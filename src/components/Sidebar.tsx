import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Sparkles } from 'lucide-react';

const mainNav = [
  { path: '/', label: 'The Vestibule', icon: '◈' },
  { path: '/oracle', label: 'The Oracle', icon: '◉' },
  { path: '/gallery', label: 'The Gallery', icon: '▣' },
  { path: '/atlas', label: 'The Atlas', icon: '◎' },
  { path: '/sanctuary', label: 'The Sanctuary', icon: '◇' },
  { path: '/collection', label: 'The Collection', icon: '□' },
  { path: '/persona', label: 'The Persona', icon: '○' },
  { path: '/voice', label: 'Talk to Lumina', icon: '◬' },
];

const funNav = [
  { path: '/fortune', label: 'Fortune', icon: '✧' },
  { path: '/arcade', label: 'Arcade', icon: '▲' },
];

export default function Sidebar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`w-[240px] h-full p-8 flex flex-col relative z-20 transition-colors duration-700 ${
      isDark 
        ? 'glass-sidebar' 
        : 'glass-sidebar-light'
    }`}>
      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 mt-2">
        <Sparkles size={20} className="text-luma-gold" />
        <div className={`font-serif text-xl font-semibold tracking-[0.15em] ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>
          LUMINA
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex flex-col gap-1">
        {mainNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.div
              key={item.path}
              layout
              whileHover={{ x: 6, scale: 1.01, backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="rounded-md"
            >
              <NavLink
                to={item.path}
                className={`relative flex items-center gap-3 font-sans text-[13px] px-3 py-2.5 rounded-md transition-colors duration-300 ${
                  isActive 
                    ? `font-medium ${isDark ? 'text-luma-gold bg-white/5' : 'text-luma-gold bg-luma-gold/5'}` 
                    : `font-normal ${isDark ? 'text-white/50 hover:text-white' : 'text-luma-obsidian hover:text-luma-obsidian'}`
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-luma-gold"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="text-xs opacity-60 w-4 text-center">{item.icon}</span>
                {item.label}
              </NavLink>
            </motion.div>
          );
        })}
      </nav>
      
      {/* Divider */}
      <div className={`my-6 mx-3 border-t ${isDark ? 'border-white/5' : 'border-black/5'}`} />
      
      {/* Fun Section */}
      <div className="px-3 mb-3">
        <div className="font-sans text-[10px] font-medium tracking-[0.2em] text-luma-gold uppercase">Playground</div>
      </div>
      <nav className="flex flex-col gap-1">
        {funNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.div
              key={item.path}
              layout
              whileHover={{ x: 6, scale: 1.01, backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="rounded-md"
            >
              <NavLink
                to={item.path}
                className={`relative flex items-center gap-3 font-sans text-[13px] px-3 py-2.5 rounded-md transition-colors duration-300 ${
                  isActive 
                    ? `font-medium ${isDark ? 'text-luma-gold bg-white/5' : 'text-luma-gold bg-luma-gold/5'}` 
                    : `font-normal ${isDark ? 'text-white/50 hover:text-white' : 'text-luma-obsidian hover:text-luma-obsidian'}`
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-luma-gold"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="text-xs opacity-60 w-4 text-center">{item.icon}</span>
                {item.label}
              </NavLink>
            </motion.div>
          );
        })}
      </nav>
      
      {/* Bottom: Dark Mode Toggle */}
      <div className="mt-auto flex flex-col gap-4">
        <button 
          onClick={toggleTheme}
          className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-500 cursor-pointer group ${
            isDark 
              ? 'bg-white/5 hover:bg-white/10 text-white/70' 
              : 'bg-black/[0.02] hover:bg-black/[0.04] text-luma-obsidian/70'
          }`}
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            {isDark ? <Sun size={16} className="text-luma-gold" /> : <Moon size={16} />}
          </motion.div>
          <span className="font-sans text-xs tracking-wider">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        
        <div className={`font-sans text-[10px] tracking-[0.15em] uppercase px-3 ${isDark ? 'text-white/80' : 'text-black/20'}`}>
          System Active · v2.0
        </div>
      </div>
    </div>
  );
}
