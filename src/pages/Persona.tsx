import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Shield, Wifi, Fingerprint, Bell, Globe, Lock, Eye } from 'lucide-react';

const tabSections: Record<string, { category: string; items: { label: string; desc: string; icon: typeof Shield; enabled: boolean }[] }[]> = {
  Preferences: [
    { category: 'Oracle Interface', items: [
      { label: 'Voice Synthesis', desc: 'Enable acoustic resonance for Oracle readouts.', icon: Bell, enabled: true },
      { label: 'Proactive Curation', desc: 'Oracle autonomously adjusts environment based on vitals.', icon: Globe, enabled: false },
      { label: 'Ambient Learning', desc: 'Allow Oracle to learn from your behavioral patterns.', icon: Eye, enabled: true },
    ]},
    { category: 'Environment', items: [
      { label: 'Auto Climate', desc: 'Sanctuary temperature adjusts to circadian rhythm.', icon: Globe, enabled: true },
      { label: 'Sound Isolation', desc: 'Active noise cancellation in all living spaces.', icon: Bell, enabled: true },
    ]},
  ],
  Security: [
    { category: 'Authentication', items: [
      { label: 'Biometric Lock', desc: 'Fingerprint + retinal scan for all access points.', icon: Fingerprint, enabled: true },
      { label: 'Two-Factor Auth', desc: 'Secondary verification via encrypted device.', icon: Lock, enabled: true },
      { label: 'Guest Passkeys', desc: 'Temporary access tokens for approved visitors.', icon: Shield, enabled: false },
    ]},
    { category: 'Privacy', items: [
      { label: 'Location Masking', desc: 'Obfuscate real-time location from third parties.', icon: Globe, enabled: true },
      { label: 'Data Encryption', desc: 'AES-256 encryption on all personal data.', icon: Lock, enabled: true },
    ]},
  ],
  Systems: [
    { category: 'Connectivity', items: [
      { label: 'Mesh Network', desc: 'Private mesh across all properties.', icon: Wifi, enabled: true },
      { label: 'Satellite Backup', desc: 'Starlink failover for remote locations.', icon: Globe, enabled: false },
    ]},
    { category: 'Automation', items: [
      { label: 'Smart Lighting', desc: 'Circadian-aware lighting across all spaces.', icon: Bell, enabled: true },
      { label: 'Vehicle Pre-Warm', desc: 'Autonomous climate prep 15 min before departure.', icon: Shield, enabled: true },
      { label: 'Staff Notifications', desc: 'Auto-notify household staff of schedule changes.', icon: Bell, enabled: true },
    ]},
  ],
};

const tabKeys = Object.keys(tabSections);

export default function Persona() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(tabKeys[0]);
  const [toggleState, setToggleState] = useState<Record<string, boolean>>({});

  const sections = tabSections[activeTab];

  const isToggled = (label: string, defaultVal: boolean) => {
    return toggleState[label] !== undefined ? toggleState[label] : defaultVal;
  };

  const toggle = (label: string, defaultVal: boolean) => {
    setToggleState(prev => ({
      ...prev,
      [label]: !(prev[label] !== undefined ? prev[label] : defaultVal)
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="page-padding h-full flex flex-col relative overflow-y-auto"
    >
      {/* Tabs */}
      <div className="flex gap-6 mb-12 w-fit ml-auto">
        {tabKeys.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-sans text-sm pb-1.5 transition-all duration-300 ${
              activeTab === tab
                ? `font-medium border-b-2 border-luma-gold ${isDark ? 'text-white' : 'text-luma-obsidian'}`
                : `${isDark ? 'text-white/80 hover:text-white/70' : 'text-luma-obsidian hover:text-luma-obsidian'}`
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex gap-24 max-w-5xl mx-auto w-full">
        {/* Profile */}
        <div className="w-[200px] shrink-0">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`w-36 h-36 rounded-full mb-10 relative overflow-hidden shadow-2xl`}
          >
            <img 
              src="/executive_persona.png" 
              alt="Abhinav" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className={`absolute bottom-0 right-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${isDark ? 'bg-[#1A1A1A] border border-white/10' : 'bg-white border border-black/5'}`}>
              <div className="w-3.5 h-3.5 rounded-full bg-luma-gold" />
            </div>
          </motion.div>
          <h1 className={`font-serif text-4xl mb-2 ${isDark ? 'text-white' : 'text-luma-obsidian'}`}>Abhinav</h1>
          <p className={`font-sans text-base ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>Executive Principal, Tier 1</p>
          <p className={`font-sans text-xs mt-4 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>Member since 2024</p>
        </div>

        {/* Settings */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col gap-12 pb-12"
          >
            {sections.map((section) => (
              <div key={section.category}>
                <div className="font-sans text-[10px] font-medium tracking-[0.15em] text-luma-gold uppercase mb-6">{section.category}</div>
                <div className="flex flex-col gap-4">
                  {section.items.map((item) => {
                    const on = isToggled(item.label, item.enabled);
                    return (
                      <div 
                        key={item.label}
                        onClick={() => toggle(item.label, item.enabled)}
                        className={`flex justify-between items-center cursor-pointer py-3 px-4 mb-1 glass-card statCard transition-all duration-300`}
                      >
                        <div className="flex items-center gap-4">
                          <item.icon size={18} className={isDark ? 'text-white/80' : 'text-luma-obsidian/80'} />
                          <div>
                            <div className={`font-sans text-base mb-0.5 ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>{item.label}</div>
                            <div className={`font-sans text-sm ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{item.desc}</div>
                          </div>
                        </div>
                        <div className={`w-12 h-7 rounded-full border relative transition-all duration-500 shrink-0 ml-8 ${
                          on ? 'bg-luma-gold/15 border-luma-gold/40' : isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
                        }`}>
                          <motion.div 
                            layout
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className={`absolute top-[3px] w-5 h-5 rounded-full shadow-sm ${
                              on ? 'right-1 bg-luma-gold shadow-luma-gold/40' : 'left-1 bg-white dark:bg-gray-400'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
