import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { getUserApiKey, setUserApiKey, clearUserApiKey } from '../lib/storage';
import { KeyRound, ShieldCheck, X } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeySubmitted: () => void;
}

export default function ApiKeyModal({ isOpen, onClose, onKeySubmitted }: ApiKeyModalProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [key, setKey] = useState('');
  const [saved, setSaved] = useState(false);
  const existingKey = getUserApiKey();

  if (!isOpen) return null;

  const handleSave = () => {
    if (key.trim()) {
      setUserApiKey(key.trim());
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        onKeySubmitted();
        onClose();
        window.location.reload(); // Refresh to re-init gemini client
      }, 1000);
    }
  };

  const handleClear = () => {
    clearUserApiKey();
    setKey('');
    onClose();
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className={`relative w-full max-w-md rounded-2xl p-8 shadow-2xl overflow-hidden ${
              isDark ? 'bg-[#1A1A1A] border border-white/10' : 'bg-white border border-black/5'
            }`}
          >
            {/* Background Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-luma-gold/20 rounded-full blur-[50px] pointer-events-none" />

            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-luma-gold/10 flex items-center justify-center text-luma-gold">
                  <KeyRound size={20} />
                </div>
                <div>
                  <h3 className={`font-serif text-xl ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>API Key Required</h3>
                  <p className={`font-sans text-xs ${isDark ? 'text-white/60' : 'text-luma-obsidian/60'}`}>Connect your Gemini key to continue.</p>
                </div>
              </div>
              <button onClick={onClose} className={`p-1 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-white/40' : 'hover:bg-black/5 text-luma-obsidian/40'}`}>
                <X size={16} />
              </button>
            </div>

            <div className="relative z-10 space-y-5">
              <div className={`p-3 rounded-lg flex items-start gap-3 font-sans text-xs leading-relaxed ${
                isDark ? 'bg-emerald-500/10 text-emerald-400/90' : 'bg-emerald-50 text-emerald-700'
              }`}>
                <ShieldCheck size={16} className="shrink-0 mt-0.5" />
                <span>Your API key is stored <strong>only in this browser's local storage</strong>. It is never logged, tracked, or sent to a third-party server.</span>
              </div>

              <div>
                <label className={`block font-sans text-xs tracking-wider uppercase mb-2 ${isDark ? 'text-white/60' : 'text-luma-obsidian/60'}`}>
                  Gemini API Key
                </label>
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={key}
                  onChange={e => setKey(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSave()}
                  className={`w-full px-4 py-3 rounded-lg font-mono text-sm outline-none transition-all ${
                    isDark 
                      ? 'bg-[#222] border border-white/10 text-white focus:border-luma-gold focus:ring-1 focus:ring-luma-gold/50' 
                      : 'bg-black/5 border border-black/10 text-luma-obsidian focus:border-luma-gold focus:ring-1 focus:ring-luma-gold/50'
                  }`}
                />
              </div>

              {existingKey && (
                <div className={`font-sans text-xs ${isDark ? 'text-white/40' : 'text-luma-obsidian/60'}`}>
                  Saved key ending in: ••••{existingKey.slice(-4)}.{' '}
                  <button onClick={handleClear} className="text-luma-gold hover:underline">Remove it.</button>
                </div>
              )}

              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-xs text-luma-gold hover:text-luma-gold/80 transition-colors"
                onClick={e => e.stopPropagation()}
              >
                Get a free API key from Google AI Studio &rarr;
              </a>
            </div>

            <div className="mt-8 flex justify-end gap-3 relative z-10">
              <button 
                onClick={onClose}
                className={`px-5 py-2.5 rounded-lg font-sans text-sm transition-colors ${
                  isDark ? 'hover:bg-white/10 text-white/80' : 'hover:bg-black/5 text-luma-obsidian'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!key.trim() || saved}
                className={`px-5 py-2.5 rounded-lg font-sans text-sm transition-all flex items-center justify-center min-w-[120px] ${
                  saved 
                    ? 'bg-emerald-500 text-white'
                    : !key.trim() 
                      ? isDark ? 'bg-white/5 text-white/30' : 'bg-black/5 text-black/30'
                      : 'bg-luma-gold hover:bg-[#C29B2B] text-white shadow-[0_4px_14px_rgba(212,175,55,0.3)]'
                }`}
              >
                {saved ? 'Saved!' : 'Connect Key'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
