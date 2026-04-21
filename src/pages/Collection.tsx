import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const collectionData: Record<string, { id: string; title: string; location: string; status: string; statusActive: boolean; meta?: string }[]> = {
  Vehicles: [
    { id: '01', title: 'Aston Martin DB12 Volante', location: 'Cannes, FR', status: 'In Transit', statusActive: true, meta: '2024 · Storm Silver · 671 HP' },
    { id: '02', title: 'Riva Aquarama Super', location: 'Lake Como, IT', status: 'Docked', statusActive: false, meta: '1972 Restoration · Mahogany · V8' },
    { id: '03', title: 'Porsche 911 Singer DLS', location: 'Los Angeles, US', status: 'Garaged', statusActive: false, meta: '2023 · Midnight Blue · Air-Cooled' },
    { id: '04', title: 'Range Rover Autobiography', location: 'London, UK', status: 'Active', statusActive: true, meta: '2025 · Santorini Black · LWB' },
    { id: '05', title: 'Gulfstream G700', location: 'Teterboro, US', status: 'Standby', statusActive: false, meta: 'N-LUMINA · 7,500 NM Range' },
  ],
  Residences: [
    { id: '01', title: 'Villa Éternelle', location: 'Cap-Ferrat, FR', status: 'Primary', statusActive: true, meta: '8,400 sqft · Waterfront · Staff: 6' },
    { id: '02', title: 'The Penthouse', location: 'Manhattan, US', status: 'Vacant', statusActive: false, meta: 'Central Park South · 67th Floor' },
    { id: '03', title: 'Chalet Lumière', location: 'Gstaad, CH', status: 'Seasonal', statusActive: false, meta: 'Alpine · Helipad · Dec—Mar' },
    { id: '04', title: 'Villa Sakura', location: 'Kyoto, JP', status: 'Preparing', statusActive: true, meta: 'Aman Managed · Arrival: Oct 12' },
  ],
  Timepieces: [
    { id: '01', title: 'Patek Philippe 5711/1A', location: 'Wrist', status: 'Worn', statusActive: true, meta: 'Nautilus · Blue Dial · 2019' },
    { id: '02', title: 'A. Lange & Söhne Datograph', location: 'Home Safe', status: 'Stored', statusActive: false, meta: 'Up/Down · Rose Gold · 2022' },
    { id: '03', title: 'Cartier Tank Française', location: 'Travel Case', status: 'Packed', statusActive: true, meta: 'Medium · Steel · Kyoto Trip' },
    { id: '04', title: 'Richard Mille RM 27-04', location: 'Bank Vault', status: 'Secured', statusActive: false, meta: 'Tourbillon · Rafael Nadal Ed.' },
  ],
};

const tabs = Object.keys(collectionData);

export default function Collection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const items = collectionData[activeTab];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="page-padding h-full flex flex-col relative"
    >
      {/* Tabs */}
      <div className="flex gap-6 mb-12 w-fit ml-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setExpandedId(null); }}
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

      <div className="w-full max-w-5xl mx-auto flex-1">
        {/* Header */}
        <div className={`flex justify-between pb-4 border-b mb-4 px-6 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <div className={`font-sans text-[10px] tracking-[0.2em] uppercase ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>Designation</div>
          <div className="flex gap-24">
            <div className={`font-sans text-[10px] tracking-[0.2em] uppercase w-32 ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>Location</div>
            <div className={`font-sans text-[10px] tracking-[0.2em] uppercase w-24 text-right ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>Status</div>
          </div>
        </div>

        {/* List */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col"
          >
            {items.map((item, i) => (
              <motion.div 
                key={item.id + activeTab}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                className={`flex flex-col px-6 py-5 mb-2 glass-card statCard cursor-pointer ${
                  expandedId === item.id
                    ? isDark ? 'bg-white/10' : 'bg-white/90'
                    : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-8">
                    <div className={`font-sans text-sm ${item.statusActive ? 'text-luma-gold' : isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{item.id}</div>
                    <div className={`font-serif text-2xl ${isDark ? 'text-white/80' : 'text-luma-obsidian/80'}`}>{item.title}</div>
                  </div>
                  <div className="flex gap-24 items-center">
                    <div className={`font-sans text-sm w-32 ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>{item.location}</div>
                    <div className={`font-sans text-xs w-24 flex items-center justify-end gap-2 ${item.statusActive ? 'text-luma-gold' : isDark ? 'text-white/80' : 'text-luma-obsidian'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${item.statusActive ? 'bg-luma-gold' : isDark ? 'bg-white/20' : 'bg-luma-gray/30'}`} />
                      {item.status}
                    </div>
                  </div>
                </div>
                
                <AnimatePresence>
                  {expandedId === item.id && item.meta && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`mt-3 ml-14 font-sans text-sm ${isDark ? 'text-white/80' : 'text-luma-obsidian'}`}
                    >
                      {item.meta}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
