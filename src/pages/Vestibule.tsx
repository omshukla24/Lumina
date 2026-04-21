import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ArrowUpRight, Plane, Thermometer, Moon as MoonIcon, Music, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const quickStats = [
  { icon: Plane, label: 'Next Flight', value: 'KIX → NRT', sub: '14h 22m', color: 'text-luma-gold' },
  { icon: Thermometer, label: 'Sanctuary', value: '68°F', sub: 'Optimal', color: 'text-emerald-500' },
  { icon: MoonIcon, label: 'Sleep Score', value: '94', sub: 'Excellent', color: 'text-indigo-400' },
  { icon: Music, label: 'Ambience', value: 'Rain + Fire', sub: 'Playing', color: 'text-amber-500' },
];

const upcomingEvents = [
  { time: '08:00', title: 'Private Sunrise Meditation', location: 'Rooftop Terrace', status: 'confirmed', url: 'https://www.calm.com' },
  { time: '11:30', title: 'Art Advisory with Claire Fontaine', location: 'Gallery Wing', status: 'confirmed', url: 'https://gagosian.com' },
  { time: '15:00', title: 'Tailoring Appointment — Kiton', location: 'Via Montenapoleone, Milan', status: 'pending', url: 'https://www.kiton.com' },
  { time: '19:30', title: "Chef's Table — Noma Alumni", location: 'Private Dining', status: 'confirmed', url: 'https://noma.dk' },
  { time: '22:00', title: 'Stargazing Session', location: 'Observatory Deck', status: 'optional', url: 'https://www.nasa.gov' },
];

export default function Vestibule() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="page-padding flex flex-col min-h-full"
    >
      {/* Header */}
      <div className="mb-10">
        <motion.h1 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
          className={`font-serif text-4xl md:text-5xl mb-3 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}
        >
          {greeting}, Abhinav.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`font-sans text-base font-light ${isDark ? 'text-white/50' : 'text-luma-obsidian'}`}
        >
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · Your space is perfectly calibrated.
        </motion.p>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quickStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              y: -6, 
              rotateX: 6, 
              rotateY: -6,
              boxShadow: isDark ? '0 20px 40px -10px rgba(212,175,55,0.2)' : '0 20px 40px -10px rgba(0,0,0,0.1)'
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 + i * 0.08 }}
            className={`glass-card statCard p-5 cursor-pointer group`}
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={18} className={stat.color} />
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-50 transition-opacity" />
            </div>
            <div className={`font-sans text-xs tracking-widest uppercase mb-1 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{stat.label}</div>
            <div className={`font-serif text-2xl ${isDark ? 'text-white' : 'text-luma-obsidian'}`} style={{ textShadow: isDark ? '0 0 25px rgba(212,175,55,0.3)' : 'none' }}>{stat.value}</div>
            <div className={`font-sans text-xs mt-1 ${stat.color}`}>{stat.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1">
        {/* Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ 
              y: -6, 
              rotateX: 2, 
              rotateY: -2,
              boxShadow: isDark ? '0 30px 60px -15px rgba(212,175,55,0.25)' : '0 30px 60px -15px rgba(0,0,0,0.15)'
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.5 }}
          onClick={() => navigate('/atlas')}
          className="glass-card statCard flex-[2] min-h-[280px] p-8 flex flex-col justify-between relative overflow-hidden group cursor-pointer"
        >
          <div className={`absolute inset-0 transition-all duration-1000 ${
            isDark 
              ? 'bg-gradient-to-br from-luma-gold/10 via-transparent to-purple-500/5' 
              : 'bg-gradient-to-br from-luma-gold/5 via-transparent to-orange-200/10'
          } group-hover:scale-110`} />
          <div className="energyGlow top-[-50px] right-[-50px] w-[200px] h-[200px]" style={{
            background: isDark ? 'radial-gradient(circle, rgba(159, 141, 235, 0.3), transparent 70%)' : 'radial-gradient(circle, rgba(212, 175, 55, 0.15), transparent 70%)'
          }} />
          
          <div className="relative z-10">
            <div className="font-sans text-xs font-medium tracking-[0.15em] text-luma-gold uppercase mb-2">
              Next Horizon
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-luma-gold/60" />
              <span className={`font-sans text-xs ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>Departing in 14h 22m</span>
            </div>
          </div>
          
          <div className="relative z-10">
            <h2 className={`font-serif text-3xl lg:text-4xl mb-3 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>Morning Silence in Kyoto</h2>
            <p className={`font-sans text-sm leading-relaxed max-w-lg ${isDark ? 'text-white/60' : 'text-luma-obsidian/60'}`}>
              Your private flight departs at dawn. The Oracle has pre-calibrated your circadian rhythm — shifting your sleep cycle over the past 48 hours for seamless arrival.
            </p>
          </div>
        </motion.div>

        {/* Right Column */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Temperature Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="glass-card p-8 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-500"
          >
            <div className="relative w-28 h-28 rounded-full flex items-center justify-center">
              <svg className="absolute inset-0" viewBox="0 0 112 112">
                <circle cx="56" cy="56" r="52" fill="none" stroke={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} strokeWidth="2" />
                <motion.circle 
                  cx="56" cy="56" r="52" fill="none" stroke="#D4AF37" strokeWidth="2"
                  strokeDasharray="326.73"
                  initial={{ strokeDashoffset: 326.73 }}
                  animate={{ strokeDashoffset: 326.73 * 0.32 }}
                  transition={{ duration: 2, delay: 1, ease: "easeOut" }}
                  strokeLinecap="round"
                  transform="rotate(-90 56 56)"
                />
              </svg>
              <div className={`font-serif text-4xl ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>68°</div>
            </div>
            <div className={`font-sans text-xs tracking-[0.15em] uppercase mt-4 ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>
              Sanctuary Temp
            </div>
          </motion.div>

          {/* Oracle Quick Access */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            onClick={() => navigate('/oracle')}
            className={`glass-card p-6 cursor-pointer group hover:shadow-lg transition-all duration-500 ${isDark ? 'hover:bg-white/10' : 'hover:bg-luma-gold/5'}`}
          >
            <div className="font-sans text-xs font-medium tracking-[0.15em] text-luma-gold uppercase mb-2">
              Ask the Oracle
            </div>
            <div className={`font-sans text-sm ${isDark ? 'text-white/50' : 'text-luma-obsidian'} group-hover:text-luma-gold transition-colors`}>
              "What should I wear in Kyoto?" →
            </div>
          </motion.div>
        </div>
      </div>

      {/* Today's Timeline */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="mt-8"
      >
        <h3 className={`font-sans text-xs font-medium tracking-[0.2em] uppercase mb-5 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>Today's Agenda</h3>
        <div className="flex flex-col gap-2">
          {upcomingEvents.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.9 + i * 0.06 }}
              onClick={() => event.url && window.open(event.url, '_blank')}
              className={`flex items-center gap-6 px-5 py-3.5 rounded-lg transition-all duration-300 cursor-pointer ${
                isDark ? 'hover:bg-white/5' : 'hover:bg-black/[0.02]'
              }`}
            >
              <span className={`font-sans text-sm font-medium w-14 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{event.time}</span>
              <div className={`w-1.5 h-1.5 rounded-full ${event.status === 'confirmed' ? 'bg-luma-gold' : event.status === 'pending' ? 'bg-amber-400' : 'bg-luma-gray/30'}`} />
              <div className="flex-1">
                <span className={`font-sans text-sm ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{event.title}</span>
              </div>
              <span className={`font-sans text-xs ${isDark ? 'text-white/25' : 'text-luma-obsidian/80'}`}>{event.location}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
