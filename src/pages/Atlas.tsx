import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowUpRight, MapPin, Calendar, Plane } from 'lucide-react';

const destinations = [
  { id: 1, type: 'Upcoming', title: 'Kyoto, Japan', desc: 'Oct 12 — Oct 18, 2026', img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&q=80', tagline: 'Morning Silence in Kyoto', sub: 'Flight & Accommodations Secured', details: ['Private villa at Aman Kyoto', 'Ryoan-ji rock garden sunrise pass', 'Chef Yoshihiro omakase booked'], url: 'https://www.aman.com/resorts/aman-kyoto' },
  { id: 2, type: 'Saved', title: 'Atacama Desert', desc: 'Astronomy Reserve', img: 'https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=1200&q=80', tagline: 'Stars Beyond Measure', sub: 'Dark Sky Reserve — Best: March—April', details: ['ALMA Observatory access', 'Luxury geodesic dome stay', 'Private astro-photography guide'], url: 'https://www.almaobservatory.org/' },
  { id: 3, type: 'Suggested', title: 'The Fjords, Norway', desc: 'Deep Winter Isolation', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', tagline: 'The Edge of Silence', sub: 'Oracle recommends: January 2027', details: ['Juvet Landscape Hotel', 'Northern Lights window: Dec—Feb', 'Private fjord cruise'], url: 'https://juvet.com/' },
];

export default function Atlas() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selected, setSelected] = useState(0);
  const active = destinations[selected];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="page-padding flex h-full gap-8 relative"
    >
      {/* Left sidebar */}
      <div className="w-[320px] flex flex-col pt-4 shrink-0">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`font-serif text-3xl mb-8 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}
        >
          Curated Horizons
        </motion.h1>

        <div className="flex flex-col gap-3">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ x: 6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 + i * 0.08 }}
              onClick={() => setSelected(i)}
              className={`p-5 mb-1 cursor-pointer glass-card statCard group ${
                selected === i
                  ? isDark ? 'bg-white/15' : 'bg-white/80'
                  : ''
              }`}
            >
              <div className={`font-sans text-[10px] font-medium tracking-[0.15em] uppercase mb-2 ${
                selected === i ? 'text-luma-gold' : isDark ? 'text-white/80' : 'text-luma-obsidian/80'
              }`}>{dest.type}</div>
              <div className={`font-serif text-lg mb-1 ${
                selected === i 
                  ? isDark ? 'text-white' : 'text-luma-obsidian'
                  : isDark ? 'text-white/50' : 'text-luma-obsidian/50'
              }`}>{dest.title}</div>
              <div className={`font-sans text-xs ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{dest.desc}</div>
              
              {selected === i && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.4 }}
                  className="mt-4 flex flex-col gap-2"
                >
                  {dest.details.map((d, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-luma-gold" />
                      <span className={`font-sans text-xs ${isDark ? 'text-white/50' : 'text-luma-obsidian'}`}>{d}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hero Image */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={active.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 rounded-xl overflow-hidden relative shadow-2xl group cursor-pointer"
          onClick={() => window.open(active.url, '_blank')}
        >
          <div className="energyGlow top-[-50px] right-[-50px] w-[300px] h-[300px]" style={{
            background: isDark ? 'radial-gradient(circle, rgba(212,175,55,0.4), transparent 70%)' : 'radial-gradient(circle, rgba(212,175,55,0.5), transparent 70%)'
          }} />
          <img 
            src={active.img} 
            alt={active.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent z-10 pointer-events-none" />
          
          <div className="absolute top-6 right-6 flex gap-2 z-20">
            <div className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-lg font-sans text-xs text-white/90 flex items-center gap-1.5">
              <MapPin size={12} /> {active.title}
            </div>
            <div className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-lg font-sans text-xs text-white/90 flex items-center gap-1.5">
              <Calendar size={12} /> {active.desc}
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-20">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 mb-4"
              >
                <Plane size={14} className="text-luma-gold" />
                <span className="font-sans text-sm text-white/80 tracking-wide">{active.sub}</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="font-serif text-5xl text-white leading-[1.1]"
                style={{ textShadow: '0 0 30px rgba(212,175,55,0.4)' }}
              >
                {active.tagline}
              </motion.h2>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
            >
              <ArrowUpRight size={20} className="text-luma-obsidian" />
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
