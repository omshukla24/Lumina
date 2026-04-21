import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        onComplete();
      }, 800);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-800 pointer-events-none ${
        isDark ? 'bg-[#0D0D0D]' : 'bg-luma-bg'
      }`}
      style={{ opacity: isFading ? 0 : 1 }}
    >
      {/* Ray-traced ambient light */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark 
            ? 'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.06) 0%, transparent 50%)'
            : 'radial-gradient(circle at 50% 45%, rgba(212,175,55,0.1) 0%, transparent 50%)'
        }}
      />

      <div className="relative flex items-center justify-center">
        {/* Outer caustic refraction ring */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: 'easeInOut'
          }}
          className="absolute w-40 h-40 rounded-full"
          style={{
            background: isDark 
              ? 'radial-gradient(circle, rgba(212,175,55,0.15), transparent 70%)'
              : 'radial-gradient(circle, rgba(212,175,55,0.25), transparent 70%)',
            filter: 'blur(30px)',
          }}
        />

        {/* Glass sphere container */}
        <motion.div
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            ease: 'easeInOut'
          }}
          className="absolute w-24 h-24 rounded-full"
          style={{
            background: isDark 
              ? 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.08), rgba(212,175,55,0.04), transparent 70%)'
              : 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.5), rgba(212,175,55,0.08), transparent 70%)',
            border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(255,255,255,0.6)',
            backdropFilter: 'blur(10px)',
            boxShadow: isDark 
              ? 'inset 0 1px 0 rgba(255,255,255,0.1), 0 8px 32px rgba(0,0,0,0.3)'
              : 'inset 0 2px 0 rgba(255,255,255,0.8), 0 8px 32px rgba(0,0,0,0.06)',
          }}
        />

        {/* Rotating Conic Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 6,
            ease: 'linear'
          }}
          className={`absolute w-16 h-16 rounded-full border-t border-r ${
            isDark ? 'border-luma-gold' : 'border-[#997F29]'
          }`}
          style={{ borderRightColor: 'transparent', borderWidth: 2 }}
        />

        {/* Inner Core with specular highlight */}
        <div className={`w-3 h-3 rounded-full relative ${
          isDark ? 'bg-luma-gold' : 'bg-[#997F29]'
        } shadow-[0_0_20px_rgba(212,175,55,0.9)]`}>
          <div className="absolute -top-[1px] left-[2px] w-1.5 h-1 rounded-full bg-white/60" />
        </div>
      </div>
    </motion.div>
  );
}
