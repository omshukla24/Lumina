import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Flame, Heart, BookOpen, Loader2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { askOracle, isApiConfigured } from '../lib/gemini';

type Mode = 'default' | 'roast' | 'hype' | 'fortune' | 'haiku' | 'story';

const modes: { id: Mode; label: string; icon: typeof Sparkles; desc: string }[] = [
  { id: 'default', label: 'Concierge', icon: Sparkles, desc: 'Elegant assistance' },
  { id: 'roast', label: 'Roast Me', icon: Flame, desc: 'Classy burns' },
  { id: 'hype', label: 'Hype Me', icon: Heart, desc: 'Maximum motivation' },
  { id: 'haiku', label: 'Haiku', icon: BookOpen, desc: '5-7-5 poetry' },
  { id: 'story', label: 'Story', icon: BookOpen, desc: 'Micro fiction' },
];

interface Message {
  role: 'user' | 'oracle';
  content: string;
  mode?: Mode;
}

const suggestedPrompts: { prompt: string; reply: string; mode: Mode }[] = [
  { prompt: 'What should I wear in Kyoto?', reply: 'Layer with intention. A relaxed linen blazer over a merino turtleneck — the mornings carry mist. At Ryoan-ji, remove your shoes at the entrance; your socks should be immaculate. I have arranged for a custom tenugui handkerchief from Eirakuya waiting at the ryokan.', mode: 'default' },
  { prompt: 'Roast my schedule today', reply: 'You have five events today and somehow still found time to ask an AI to judge you. Your "Private Sunrise Meditation" starts at 8 AM — which is adorable considering you haven\'t woken before 9 in three months. Also, a tailoring appointment in Milan? Bold move for someone who primarily wears sweatpants.', mode: 'roast' },
  { prompt: 'Give me a fortune', reply: 'The key you lost three years ago will surface in the lining of a coat you forgot you owned. What it opens is not a door — it is a conversation you have been avoiding. Prepare for December.', mode: 'fortune' },
  { prompt: 'Hype me up right now', reply: 'You are the MAIN CHARACTER of a story civilizations will study. Empires were built by people with half your vision and a quarter of your taste. Go out there and make today absolutely TREMBLE at the sight of you!', mode: 'hype' },
  { prompt: 'Write me a haiku about travel', reply: 'Ancient temple bells\nEcho through cherry blossom\nHome is where you go', mode: 'haiku' },
  { prompt: 'Tell me a story', reply: 'She found the compass in the attic of a house she\'d never lived in, its needle pointing not north, but toward a constellation that hadn\'t been visible for a thousand years. The note underneath read: "It only works for those who are already lost." She smiled — she had been waiting her entire life to hear that.', mode: 'story' },
];

export default function Oracle() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<Mode>('default');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (overrideMsg?: string, overrideReply?: string, overrideMode?: Mode) => {
    const userMsg = overrideMsg || input.trim();
    if (!userMsg || loading) return;
    setInput('');
    if (overrideMode) setActiveMode(overrideMode);
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    
    let response: string;
    if (overrideReply) {
      // Use pre-recorded reply
      await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
      response = overrideReply;
    } else {
      response = await askOracle(userMsg, overrideMode || activeMode);
    }
    setMessages(prev => [...prev, { role: 'oracle', content: response, mode: overrideMode || activeMode }]);
    setLoading(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7 }}
      className="relative w-full h-full flex flex-col"
    >
      {/* Animated Orb Background */}
      <motion.div 
        animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full blur-[80px] pointer-events-none"
        style={{
          background: isDark 
            ? 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)'
        }}
      />

      {/* Mode Selector */}
      <div className="sticky top-0 z-30 px-8 pt-6 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs tracking-wide whitespace-nowrap transition-all duration-300 ${
                activeMode === mode.id
                  ? 'bg-luma-gold text-white shadow-[0_4px_16px_rgba(212,175,55,0.3)]'
                  : isDark 
                    ? 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80' 
                    : 'bg-black/[0.03] text-luma-obsidian hover:bg-black/[0.06] hover:text-luma-obsidian'
              }`}
            >
              <mode.icon size={12} />
              {mode.label}
            </button>
          ))}
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className={`px-4 py-2 rounded-full font-sans text-xs tracking-wide whitespace-nowrap transition-all duration-300 ${
                isDark ? 'text-white/40 hover:text-white/80' : 'text-black/40 hover:text-black/80'
              }`}
            >
              Clear Chat
            </button>
          )}
        </div>
        {!isApiConfigured() && (
          <div className={`mt-2 font-sans text-xs px-3 py-1.5 rounded ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
            Add your Gemini API key to .env for live AI · Using curated responses
          </div>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 pb-48">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 pt-4">
          {messages.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center pt-24 text-center"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 rounded-full border border-luma-gold/20 flex items-center justify-center mb-8"
              >
                <Sparkles size={24} className="text-luma-gold" />
              </motion.div>
              <h2 className={`font-serif text-3xl mb-3 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>The Oracle Awaits</h2>
              <p className={`font-sans text-sm max-w-md mb-8 ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>
                Ask anything. Try switching modes — get roasted, hyped, or receive a haiku.
              </p>
              <div className="flex flex-wrap justify-center gap-2 max-w-lg">
                {suggestedPrompts.map((sp, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.08 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    onClick={() => sendMessage(sp.prompt, sp.reply, sp.mode)}
                    className={`px-4 py-2 rounded-full font-sans text-xs transition-all ${isDark ? 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white' : 'bg-black/[0.03] text-luma-obsidian/70 hover:bg-black/[0.06] hover:text-luma-obsidian'} border ${isDark ? 'border-white/5' : 'border-black/5'}`}
                  >
                    {sp.prompt}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
          
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`max-w-xl ${msg.role === 'user' ? 'self-end' : 'self-start'}`}
              >
                {msg.role === 'user' ? (
                  <div className={`px-6 py-4 rounded-2xl rounded-br-sm font-sans text-sm leading-relaxed ${
                    isDark ? 'bg-white/10 text-white/90' : 'bg-white border border-black/5 text-luma-obsidian shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {msg.mode && msg.mode !== 'default' && (
                      <span className="font-sans text-[10px] tracking-widest text-luma-gold uppercase">{msg.mode} mode</span>
                    )}
                    <div className={`font-serif text-xl leading-[1.8] ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>
                      {msg.content}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 self-start"
            >
              <Loader2 size={16} className="animate-spin text-luma-gold" />
              <span className={`font-sans text-sm ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>The Oracle is contemplating...</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className={`absolute bottom-0 left-0 right-0 p-6 flex justify-center ${
        isDark ? 'bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/95 to-transparent' : 'bg-gradient-to-t from-luma-bg via-luma-bg/95 to-transparent'
      } h-36 items-end`}>
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className={`w-full max-w-3xl rounded-full p-1.5 pl-6 flex items-center relative overflow-hidden ${
            isDark 
              ? 'bg-white/[0.07] border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)]' 
              : 'bg-white/70 border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]'
          }`}
          style={{ backdropFilter: 'blur(24px) saturate(180%)' }}
        >
          <input 
            ref={inputRef}
            type="text"
            placeholder={`Speak with the Oracle (${activeMode} mode)...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`flex-1 bg-transparent border-none outline-none font-sans text-base ${isDark ? 'text-white placeholder:text-white/80' : 'text-luma-obsidian placeholder:text-luma-obsidian/80'}`}
          />
          <button 
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-full bg-luma-gold flex items-center justify-center text-white shadow-[0_4px_16px_rgba(212,175,55,0.4)] hover:bg-[#C29B2B] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Send size={16} />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
