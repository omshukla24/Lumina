import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { askOracle } from '../lib/gemini';
import { Mic, MicOff, Sparkles } from 'lucide-react';

// Speech APIs
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const voiceSuggestions = [
  { label: "Check my vitals", prompt: "How are my vitals looking right now?" },
  { label: "Kyoto weather", prompt: "What is the forecast for my arrival in Kyoto?" },
  { label: "Music for focus", prompt: "Recommend some ambient music for high-level focus." },
  { label: "Oracle's mood", prompt: "How are you feeling today, Lumina?" },
];

export default function Voice() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        
        recognition.onstart = () => {
          setIsListening(true);
          setErrorStatus(null);
        };
        
        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };
        
        recognition.onerror = (event: any) => {
          console.error("Speech Recognition Error", event.error);
          setIsListening(false);
          if (event.error === 'not-allowed') {
            setErrorStatus("Microphone access denied.");
          }
        };

        recognition.onend = async () => {
          setIsListening(false);
          if (transcriptRef.current.trim().length > 0) {
            handleQuery(transcriptRef.current);
          }
        };

        recognitionRef.current = recognition;
      } else {
        setErrorStatus("Your browser does not support Speech Recognition.");
      }
    }
  }, []);

  const transcriptRef = useRef(transcript);
  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startListening = () => {
    if (synthRef.current) synthRef.current.cancel();
    setTranscript('');
    setResponse('');
    setErrorStatus(null);
    try {
      recognitionRef.current.start();
    } catch (e) {
      console.error("Recognition start error", e);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleQuery = async (text: string) => {
    setTranscript(text);
    setIsSpeaking(true);
    try {
      const gptReply = await askOracle(text, 'default');
      setResponse(gptReply);
      speakResponse(gptReply);
    } catch (e) {
      setIsSpeaking(false);
      setErrorStatus("Failed to reach the Oracle.");
    }
  };

  const speakResponse = (text: string) => {
    if (!synthRef.current) {
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = synthRef.current.getVoices();
    const premiumVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Premium')) || voices.find(v => v.lang.startsWith('en'));
    if (premiumVoice) utterance.voice = premiumVoice;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    synthRef.current.speak(utterance);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7 }}
      className="relative w-full h-full flex flex-col items-center justify-center page-padding overflow-hidden"
      onClick={() => isListening && stopListening()}
    >
      {/* Dynamic Background Orb */}
      <motion.div 
        animate={{ 
          scale: isSpeaking ? [1, 1.2, 1] : isListening ? [1, 1.05, 1] : 1,
          opacity: isSpeaking ? [0.4, 0.7, 0.4] : 0.3,
          rotate: isSpeaking ? [0, 360] : 0
        }}
        transition={{ 
          duration: isSpeaking ? 3 : isListening ? 1.5 : 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none"
        style={{
          background: isDark 
            ? 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(212,175,55,0.3) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-2xl text-center w-full">
        {/* The Core Visualizer */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleListening(); }}
          className={`relative w-32 h-32 rounded-full mb-12 flex items-center justify-center transition-all duration-700 outline-none ${
            isListening ? 'scale-110' : ''
          }`}
          style={{
            background: isListening
              ? 'linear-gradient(135deg, rgba(212,175,55,0.9), rgba(197,160,30,1))'
              : isSpeaking
                ? 'linear-gradient(135deg, rgba(251,191,36,0.85), rgba(245,158,11,0.9))'
                : isDark 
                  ? 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))'
                  : 'linear-gradient(135deg, rgba(0,0,0,0.04), rgba(0,0,0,0.08))',
            backdropFilter: 'blur(20px) saturate(180%)',
            border: isListening 
              ? '1px solid rgba(255,255,255,0.3)'
              : isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
            boxShadow: isListening
              ? '0 0 60px rgba(212,175,55,0.6), inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.1)'
              : isSpeaking
                ? '0 0 40px rgba(251,191,36,0.4), inset 0 2px 0 rgba(255,255,255,0.2)'
                : isDark 
                  ? 'inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px rgba(0,0,0,0.2)'
                  : 'inset 0 2px 0 rgba(255,255,255,0.7), 0 8px 24px rgba(0,0,0,0.04)',
          }}
        >
          {(isListening || isSpeaking) && (
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-current pointer-events-none"
            />
          )}

          {isSpeaking ? (
            <Sparkles size={40} className={isDark ? 'text-luma-obsidian' : 'text-white'} />
          ) : isListening ? (
             <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1, repeat: Infinity }}>
               <Mic size={40} className={isDark ? 'text-luma-obsidian' : 'text-white'} />
             </motion.div>
          ) : (
            <MicOff size={40} className={isDark ? 'text-white/40' : 'text-luma-obsidian/40'} />
          )}
        </button>

        {/* Text Feeds */}
        <div className="h-40 flex flex-col justify-center items-center w-full px-8 mb-8">
          <AnimatePresence mode="wait">
            {errorStatus ? (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-sans text-sm text-red-500/80"
              >
                {errorStatus}
              </motion.p>
            ) : isListening ? (
              <motion.div
                key="listening"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-4 w-full"
              >
                <div className="flex gap-2.5">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [8, 24, 8] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1.5 bg-luma-gold rounded-full"
                    />
                  ))}
                </div>
                <p className={`font-sans text-xl font-light w-full truncate ${isDark ? 'text-white/90' : 'text-luma-obsidian'}`}>
                  {transcript || "Listening..."}
                </p>
              </motion.div>
            ) : isSpeaking ? (
              <motion.div
                key="speaking"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-6"
              >
                <p className={`font-serif text-2xl leading-relaxed italic ${isDark ? 'text-luma-gold/90' : 'text-luma-gold'}`}>
                  "{response}"
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center"
              >
                <h2 className={`font-serif text-3xl mb-3 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>Talk to Lumina</h2>
                <p className={`font-sans text-sm ${isDark ? 'text-white/60' : 'text-luma-obsidian/60'}`}>
                  Click the orb and speak, or tap a suggestion below.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Voice Suggestions */}
        {!isListening && !isSpeaking && (
          <div className="flex flex-wrap justify-center gap-2 max-w-lg mt-4">
            {voiceSuggestions.map((vs, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                whileHover={{ scale: 1.05, backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}
                onClick={(e) => { e.stopPropagation(); handleQuery(vs.prompt); }}
                className={`px-4 py-2 rounded-full font-sans text-xs border transition-all ${
                  isDark ? 'bg-white/5 border-white/10 text-white/70' : 'bg-black/[0.02] border-black/5 text-luma-obsidian/60'
                }`}
              >
                {vs.label}
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
