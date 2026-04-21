import { motion } from 'framer-motion';
import { useRef, useEffect, useState, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';
import { RotateCcw, Trophy } from 'lucide-react';
import { playSound } from '../lib/audio';

interface Orb { x: number; y: number; vx: number; vy: number; radius: number; trail: { x: number; y: number }[] }
interface Obstacle { x: number; y: number; w: number; h: number; color: string }
interface Star { x: number; y: number; collected: boolean }

export default function Arcade() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbRef = useRef<Orb>({ x: 100, y: 100, vx: 0, vy: 0, radius: 12, trail: [] });
  const mouseRef = useRef({ x: 0, y: 0 });
  const starsRef = useRef<Star[]>([]);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const animRef = useRef<number>(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem('lumina-arcade-hs') || '0'));
  const [levelUp, setLevelUp] = useState(false);
  const scoreRef = useRef(0);

  const initLevel = useCallback((canvas: HTMLCanvasElement, resetScore: boolean = true) => {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    orbRef.current = { x: 80, y: h / 2, vx: 0, vy: 0, radius: 12, trail: [] };
    
    if (resetScore) {
      scoreRef.current = 0;
      setScore(0);
    }

    // Generate obstacles
    obstaclesRef.current = [];
    for (let i = 0; i < 8; i++) {
      obstaclesRef.current.push({
        x: 200 + Math.random() * (w - 400),
        y: 50 + Math.random() * (h - 100),
        w: 40 + Math.random() * 120,
        h: 15 + Math.random() * 40,
        color: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
      });
    }

    // Generate stars
    starsRef.current = [];
    for (let i = 0; i < 12; i++) {
      let x: number, y: number, valid: boolean;
      do {
        x = 100 + Math.random() * (w - 200);
        y = 50 + Math.random() * (h - 100);
        valid = !obstaclesRef.current.some(o => x > o.x - 20 && x < o.x + o.w + 20 && y > o.y - 20 && y < o.y + o.h + 20);
      } while (!valid);
      starsRef.current.push({ x, y, collected: false });
    }
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initLevel(canvas, true);
    };
    resize();

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMove);

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const orb = orbRef.current;
      
      // Clear
      ctx.fillStyle = isDark ? '#0D0D0D' : '#FCFCFC';
      ctx.fillRect(0, 0, w, h);

      // Draw obstacles
      obstaclesRef.current.forEach(o => {
        ctx.fillStyle = o.color;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 6);
        ctx.fill();
      });

      // Draw stars
      starsRef.current.forEach(s => {
        if (s.collected) return;
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(Date.now() / 1000);
        ctx.fillStyle = '#D4AF37';
        ctx.globalAlpha = 0.8 + Math.sin(Date.now() / 400) * 0.2;
        // Draw star shape
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
          const r = i === 0 ? 8 : 8;
          ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
          const innerAngle = angle + (2 * Math.PI) / 10;
          ctx.lineTo(Math.cos(innerAngle) * 4, Math.sin(innerAngle) * 4);
        }
        ctx.closePath();
        ctx.fill();
        
        // Glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
        ctx.restore();
      });

      // Physics: follow mouse
      const dx = mouseRef.current.x - orb.x;
      const dy = mouseRef.current.y - orb.y;
      orb.vx += dx * 0.008;
      orb.vy += dy * 0.008;
      orb.vx *= 0.95;
      orb.vy *= 0.95;

      // Collision with obstacles
      obstaclesRef.current.forEach(o => {
        const cx = Math.max(o.x, Math.min(orb.x, o.x + o.w));
        const cy = Math.max(o.y, Math.min(orb.y, o.y + o.h));
        const distX = orb.x - cx;
        const distY = orb.y - cy;
        const dist = Math.sqrt(distX * distX + distY * distY);
        if (dist < orb.radius) {
          const overlap = orb.radius - dist;
          const nx = distX / dist || 0;
          const ny = distY / dist || 0;
          orb.x += nx * overlap;
          orb.y += ny * overlap;
          orb.vx = nx * Math.abs(orb.vx) * 0.5;
          orb.vy = ny * Math.abs(orb.vy) * 0.5;
        }
      });

      orb.x += orb.vx;
      orb.y += orb.vy;

      // Boundary
      orb.x = Math.max(orb.radius, Math.min(w - orb.radius, orb.x));
      orb.y = Math.max(orb.radius, Math.min(h - orb.radius, orb.y));

      // Star collection
      starsRef.current.forEach(s => {
        if (s.collected) return;
        const d = Math.sqrt((orb.x - s.x) ** 2 + (orb.y - s.y) ** 2);
        if (d < orb.radius + 10) {
          playSound('star');
          s.collected = true;
          scoreRef.current += 100;
          setScore(scoreRef.current);
          if (scoreRef.current > highScore) {
            setHighScore(scoreRef.current);
            localStorage.setItem('lumina-arcade-hs', String(scoreRef.current));
          }
        }
      });

      // Trail
      orb.trail.push({ x: orb.x, y: orb.y });
      if (orb.trail.length > 30) orb.trail.shift();

      // Draw trail
      orb.trail.forEach((t, i) => {
        const alpha = i / orb.trail.length;
        ctx.beginPath();
        ctx.arc(t.x, t.y, orb.radius * alpha * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${alpha * 0.3})`;
        ctx.fill();
      });

      // Draw orb
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      const gradient = ctx.createRadialGradient(orb.x - 3, orb.y - 3, 0, orb.x, orb.y, orb.radius);
      gradient.addColorStop(0, '#F5E8C7');
      gradient.addColorStop(0.6, '#D4AF37');
      gradient.addColorStop(1, '#A08520');
      ctx.fillStyle = gradient;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#D4AF37';
      ctx.fill();
      ctx.shadowBlur = 0;

      // Check if all collected
      if (starsRef.current.length > 0 && starsRef.current.every(s => s.collected)) {
        playSound('level');
        initLevel(canvas, false);
        scoreRef.current += 500; // level bonus
        setScore(scoreRef.current);
        setLevelUp(true);
        setTimeout(() => setLevelUp(false), 2000);
      }

      animRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener('mousemove', handleMove);
    };
  }, [isDark, initLevel, highScore]);

  const resetGame = () => {
    const canvas = canvasRef.current;
    if (canvas) initLevel(canvas, true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="h-full flex flex-col relative"
    >
      {/* Top bar */}
      <div className={`flex items-center justify-between px-8 py-4 border-b z-20 ${isDark ? 'border-white/5' : 'border-black/5'}`}>
        <div className="flex items-center gap-4">
          <span className={`font-serif text-lg ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>Arcade</span>
          <span className={`font-sans text-xs px-2 py-1 rounded ${isDark ? 'bg-white/5 text-white/80' : 'bg-black/5 text-luma-obsidian/80'}`}>
            Guide the orb · Collect the stars
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Trophy size={14} className="text-luma-gold" />
            <span className={`font-sans text-sm ${isDark ? 'text-white/60' : 'text-luma-obsidian/60'}`}>Best: {highScore}</span>
          </div>
          <div className={`font-serif text-2xl font-semibold ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>
            {score}
          </div>
          <button onClick={resetGame} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-sans text-xs ${isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-black/5 text-luma-obsidian hover:bg-black/10'} transition-all`}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full cursor-none" />
        
        {/* Level Up UI overlay */}
        {levelUp && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            <h2 className="font-serif text-6xl text-luma-gold mb-2" style={{ textShadow: '0 0 30px rgba(212,175,55,0.6)' }}>LEVEL CLEARED</h2>
            <div className="font-sans tracking-[0.3em] text-white/80 uppercase">+500 BONUS</div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
