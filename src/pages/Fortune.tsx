import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { RotateCcw, Share2 } from 'lucide-react';
import { playSound } from '../lib/audio';

const fortunes = [
  { title: 'The Golden Thread', wisdom: 'A connection you dismissed as coincidence will reveal itself as the most important thread in your tapestry. Follow it before the next new moon.', symbol: '◈', category: 'Destiny' },
  { title: 'The Obsidian Mirror', wisdom: 'What you see as your greatest weakness is actually a door. The lock is not on the outside — it never was.', symbol: '◉', category: 'Self' },
  { title: 'The Compass Rose', wisdom: 'You will be presented with four paths. Three lead to comfort. One leads to transformation. You already know which one calls to you.', symbol: '✦', category: 'Journey' },
  { title: 'The Celestial Key', wisdom: 'Someone will offer you exactly what you have been asking for. The test is whether you recognize it when it arrives wearing humble clothes.', symbol: '☆', category: 'Opportunity' },
  { title: 'The Silent Bell', wisdom: 'The answer you seek is not in motion but in stillness. Stop searching for three days. On the fourth day, it will find you.', symbol: '◇', category: 'Patience' },
  { title: 'The Burning Page', wisdom: 'Release the plan you have been clutching. What wants to emerge is more magnificent than what you designed.', symbol: '△', category: 'Surrender' },
  { title: 'The Jade Emperor', wisdom: 'Your next bold action will ripple outward for seven years. Act not from fear, but from the version of yourself you are becoming.', symbol: '□', category: 'Power' },
  { title: 'The Moonlit Garden', wisdom: 'A forgotten skill from your childhood holds the solution to your current challenge. Return to what once brought you effortless joy.', symbol: '○', category: 'Origin' },
  { title: 'The Iron Bridge', wisdom: 'The relationship straining under weight is actually being strengthened. Pressure creates bonds that convenience never could.', symbol: '▽', category: 'Connection' },
  { title: 'The Alchemist\'s Fire', wisdom: 'What is dissolving in your life right now is not destruction — it is transmutation. Gold does not fear the crucible.', symbol: '◎', category: 'Change' },
];

export default function Fortune() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [drawn, setDrawn] = useState<typeof fortunes[number] | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);

  const drawCard = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setDrawn(null);
    playSound('reveal');
    
    setTimeout(() => {
      const card = fortunes[Math.floor(Math.random() * fortunes.length)];
      setDrawn(card);
      setIsFlipping(false);
    }, 3500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="page-padding h-full flex flex-col items-center relative overflow-hidden"
    >
      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -800],
              x: [0, Math.sin(i) * 100],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
            className="absolute w-1 h-1 rounded-full bg-luma-gold/50"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-10px',
            }}
          />
        ))}
      </div>

      <div className="mt-8 mb-10 text-center relative z-10">
        <h1 className={`font-serif text-4xl mb-3 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>Fortune</h1>
        <p className={`font-sans text-base font-light ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>
          Draw a card. Receive a truth.
        </p>
      </div>

      {/* Card Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center -mt-16">
        <AnimatePresence mode="wait">
          {!drawn ? (
            <motion.div
              key="deck"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              transition={{ duration: 0.5 }}
              onClick={drawCard}
              className={`w-72 h-[420px] rounded-2xl cursor-pointer flex flex-col items-center justify-center relative overflow-hidden group ${
                isDark ? 'bg-gradient-to-br from-[#1A1A1A] to-[#111]' : 'bg-gradient-to-br from-[#F5F0E6] to-[#E8DBC0]'
              } border ${isDark ? 'border-luma-gold/20' : 'border-luma-gold/30'} shadow-2xl hover:shadow-[0_24px_64px_rgba(212,175,55,0.2)] transition-all duration-700`}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 border border-luma-gold/10 rounded-full"
              />
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-16 border border-dashed border-luma-gold/15 rounded-full"
              />
              <motion.div
                animate={{ rotate: [0, -360] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-24 border border-dotted border-luma-gold/10 rounded-full"
              />
              
              {isFlipping ? (
                <motion.div
                  animate={{ rotateY: [0, 720, 1440, 2160], scale: [1, 0.9, 1.1, 1] }}
                  transition={{ duration: 3.5, ease: 'easeInOut' }}
                  className="flex flex-col items-center"
                >
                  <div className={`font-serif text-6xl mb-6 ${isDark ? 'text-luma-gold' : 'text-luma-gold'}`}>✦</div>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((j) => (
                      <motion.div
                        key={j}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: j * 0.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-luma-gold"
                      />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className={`font-serif text-6xl mb-6 ${isDark ? 'text-luma-gold/60' : 'text-luma-gold/80'}`}>✦</div>
                  <div className={`font-sans text-sm tracking-[0.2em] uppercase ${isDark ? 'text-white/80' : 'text-luma-obsidian/40'} group-hover:text-luma-gold transition-colors`}>
                    Tap to Draw
                  </div>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="card"
              initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`w-80 rounded-2xl p-8 flex flex-col relative overflow-hidden ${
                isDark ? 'bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D]' : 'bg-gradient-to-br from-white to-[#F5F0E6]'
              } border ${isDark ? 'border-luma-gold/20' : 'border-luma-gold/30'} shadow-2xl`}
            >
              {/* Confetti Burst */}
              <div className="absolute inset-0 pointer-events-none z-0">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={`confetti-${i}`}
                    initial={{ left: '50%', top: '50%', scale: 0, opacity: 1 }}
                    animate={{
                      left: `${50 + (Math.random() - 0.5) * 150}%`,
                      top: `${50 + (Math.random() - 0.5) * 150}%`,
                      scale: Math.random() * 1.5 + 0.5,
                      opacity: 0,
                      rotate: Math.random() * 360
                    }}
                    transition={{ duration: 1.5 + Math.random(), ease: 'easeOut' }}
                    className="absolute w-2 h-2 bg-luma-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                    style={{ borderRadius: Math.random() > 0.5 ? '50%' : '2px' }}
                  />
                ))}
              </div>

              <div className="text-center mb-6 relative z-10">
                <div className="font-sans text-[10px] tracking-[0.2em] text-luma-gold uppercase mb-3">{drawn.category}</div>
                <div className={`text-5xl mb-4 ${isDark ? 'text-luma-gold/60' : 'text-luma-gold'}`}>{drawn.symbol}</div>
                <h2 className={`font-serif text-2xl ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>{drawn.title}</h2>
              </div>
              
              <div className={`w-12 h-[1px] mx-auto mb-6 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
              
              <p className={`font-serif text-lg leading-[1.9] text-center italic ${isDark ? 'text-white/60' : 'text-luma-obsidian/60'}`}>
                "{drawn.wisdom}"
              </p>

              <div className="flex justify-center gap-3 mt-8">
                <button onClick={drawCard} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-sans text-xs ${isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-black/5 text-luma-obsidian hover:bg-black/10'} transition-all`}>
                  <RotateCcw size={12} /> Draw Again
                </button>
                <button className={`flex items-center gap-2 px-4 py-2 rounded-lg font-sans text-xs ${isDark ? 'bg-white/5 text-white/50 hover:bg-white/10' : 'bg-black/5 text-luma-obsidian hover:bg-black/10'} transition-all`}>
                  <Share2 size={12} /> Share
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </motion.div>
  );
}
