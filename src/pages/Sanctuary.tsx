import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const tabData: Record<string, { metric: string; unit: string; desc: string; waveColor: string; data: { label: string; time: string; value: string }[] }> = {
  'Circadian Rhythm': {
    metric: '8h 42m',
    unit: '',
    desc: 'The ambient lighting shifted perfectly in sync with your delta waves.',
    waveColor: '#D4AF37',
    data: [
      { label: 'REM Peak', time: '03:42 AM', value: '94%' },
      { label: 'Deep Sleep', time: '01:15 AM', value: '2h 18m' },
      { label: 'Light Sleep', time: '11:30 PM', value: '1h 45m' },
      { label: 'Wake Time', time: '06:12 AM', value: 'Natural' },
    ],
  },
  'Air Quality': {
    metric: '98',
    unit: 'AQI',
    desc: 'HEPA filtration cycled at 03:00 AM. Humidity is maintained at golden ratio.',
    waveColor: '#4ECDC4',
    data: [
      { label: 'PM2.5', time: 'Current', value: '3 µg/m³' },
      { label: 'Humidity', time: 'Optimal', value: '61.8%' },
      { label: 'CO₂', time: 'Below Avg', value: '412 ppm' },
      { label: 'Temperature', time: 'Stable', value: '68.2°F' },
    ],
  },
  'Acoustics': {
    metric: '22',
    unit: 'dB',
    desc: 'Active noise cancellation absorbed 94% of external frequencies overnight.',
    waveColor: '#A78BFA',
    data: [
      { label: 'Ambient Floor', time: 'Night', value: '18 dB' },
      { label: 'Peak Noise', time: '05:22 AM', value: '34 dB' },
      { label: 'ANC Efficiency', time: 'Active', value: '94.2%' },
      { label: 'White Noise', time: 'Applied', value: 'Pink Noise' },
    ],
  },
};

const tabs = Object.keys(tabData);

export default function Sanctuary() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const current = tabData[activeTab];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative h-full flex flex-col overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: `radial-gradient(circle at 50% 100%, ${current.waveColor}15 0%, transparent 60%)`
      }} />

      {/* Tab Bar */}
      <div className="page-padding pb-0 flex gap-6 relative z-20">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-sans text-sm pb-1.5 transition-all duration-300 ${
              activeTab === tab
                ? `font-medium border-b-2 ${isDark ? 'text-white' : 'text-luma-obsidian'}`
                : `${isDark ? 'text-white/80 hover:text-white/70' : 'text-luma-obsidian hover:text-luma-obsidian'}`
            }`}
            style={{ borderColor: activeTab === tab ? current.waveColor : 'transparent' }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex flex-col items-center justify-center relative z-20 pointer-events-none -mt-8"
        >
          <div className="font-sans text-sm tracking-[0.2em] uppercase mb-6" style={{ color: current.waveColor }}>
            {activeTab === 'Circadian Rhythm' ? 'Deep Rest State Achieved' : activeTab === 'Air Quality' ? 'Pristine Environment' : 'Silence Optimized'}
          </div>
          
          <div className={`font-serif text-[90px] leading-none mb-3 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>
            {current.metric}<span className={`text-4xl ml-2 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{current.unit}</span>
          </div>
          
          <div className={`font-sans text-base font-light mb-12 text-center max-w-lg ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>
            {current.desc}
          </div>

          {/* Data Points */}
          <div className="flex gap-8 pointer-events-auto">
            {current.data.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className={`text-center px-6 py-4 glass-card statCard`}
              >
                <div className={`font-sans text-[10px] tracking-widest uppercase mb-2 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{d.label}</div>
                <div className="font-serif text-xl mb-1" style={{ color: current.waveColor }}>{d.value}</div>
                <div className={`font-sans text-xs ${isDark ? 'text-white/40' : 'text-luma-obsidian/80'}`}>{d.time}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Animated Waves */}
      <motion.div 
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 h-[50%] pointer-events-none z-10"
      >
        <svg preserveAspectRatio="none" className="w-full h-full" viewBox="0 0 1440 400">
          <defs>
            <linearGradient id="waveGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={current.waveColor} stopOpacity="0.2" />
              <stop offset="100%" stopColor={current.waveColor} stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={current.waveColor} stopOpacity="0.08" />
              <stop offset="100%" stopColor={current.waveColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <motion.path 
            initial={{ d: "M0,400 C320,400 420,400 720,400 C1020,400 1200,400 1440,400 L1440,400 L0,400 Z" }}
            animate={{ d: "M0,200 C320,300 420,-50 720,100 C1020,250 1200,50 1440,150 L1440,400 L0,400 Z" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            fill="url(#waveGrad2)" 
          />
          <motion.path 
            initial={{ d: "M0,400 C250,400 450,400 750,400 C1050,400 1250,400 1440,400 L1440,400 L0,400 Z" }}
            animate={{ d: "M0,250 C250,50 450,350 750,150 C1050,-50 1250,250 1440,100 L1440,400 L0,400 Z" }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
            fill="url(#waveGrad1)" 
          />
          <motion.path 
            initial={{ d: "M0,400 C250,400 450,400 750,400 C1050,400 1250,400 1440,400" }}
            animate={{ d: "M0,250 C250,50 450,350 750,150 C1050,-50 1250,250 1440,100" }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
            fill="none" stroke={current.waveColor} strokeWidth="1.5" 
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
