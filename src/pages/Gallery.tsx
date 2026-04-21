import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ExternalLink } from 'lucide-react';

const galleryData: Record<string, { id: number; title: string; desc: string; height: string; gradient: string; img: string }[]> = {
  'All Memories': [
    { id: 1, title: 'Aomori Silence', desc: 'Japan — Winter 2025', height: '350px', gradient: 'from-[#C4A882] to-[#8B7355]', img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80' },
    { id: 2, title: 'Park Güell', desc: 'Barcelona — Spring 2025', height: '250px', gradient: 'from-[#D4C5A9] to-[#A89274]', img: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80' },
    { id: 3, title: 'Gion District', desc: 'Kyoto · Geisha Quarter', height: '420px', gradient: 'from-[#EAE5D9] to-[#C4A37A]', img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80' },
    { id: 4, title: 'Santorini Dusk', desc: 'Greece — Summer 2025', height: '180px', gradient: 'from-[#7CA5D8] to-[#4A7AB5]', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80' },
    { id: 5, title: 'Atacama Stars', desc: 'Chile — March 2026', height: '300px', gradient: 'from-[#2C2440] to-[#1A1230]', img: 'https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=600&q=80' },
    { id: 6, title: 'Bali Temple', desc: 'Indonesia — August 2025', height: '360px', gradient: 'from-[#6B8E7B] to-[#3D6B52]', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80' },
    { id: 7, title: 'Kiyomizu Pagoda', desc: 'Kyoto — October 2026', height: '280px', gradient: 'from-[#E0D5C5] to-[#B5A08A]', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80' },
    { id: 8, title: 'Alpine Heights', desc: 'Above the clouds — Feb 2026', height: '320px', gradient: 'from-[#6B8FAD] to-[#3D5F7B]', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80' },
    { id: 9, title: 'Drakensberg', desc: 'South Africa — Jan 2026', height: '240px', gradient: 'from-[#D4A574] to-[#C08040]', img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80' },
  ],
  'Kyoto 2026': [
    { id: 10, title: 'Mount Fuji', desc: 'From Chureito Pagoda', height: '400px', gradient: 'from-[#B0C4DE] to-[#6B8FAD]', img: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&q=80' },
    { id: 11, title: 'Fushimi Gates', desc: 'Thousand Torii', height: '350px', gradient: 'from-[#C44628] to-[#8B2010]', img: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&q=80' },
    { id: 12, title: 'Gion Street', desc: 'Traditional Shopfront', height: '280px', gradient: 'from-[#C4B896] to-[#A09070]', img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=80' },
  ],
  'Gen Art': [
    { id: 13, title: 'Liquid Gold Flow', desc: 'Generative • Lumina AI', height: '380px', gradient: 'from-[#D4AF37] to-[#8B7320]', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80' },
    { id: 14, title: 'Obsidian Fracture', desc: 'Generative • Lumina AI', height: '300px', gradient: 'from-[#333333] to-[#1A1A1A]', img: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=600&q=80' },
    { id: 15, title: 'Emerging Form', desc: 'Generative • Lumina AI', height: '340px', gradient: 'from-[#E8D5B8] to-[#C4A882]', img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&q=80' },
  ],
};

const tabs = Object.keys(galleryData);

export default function Gallery() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = galleryData[activeTab];
  const columns: typeof images[] = [[], [], []];
  images.forEach((img, i) => columns[i % 3].push(img));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="page-padding h-full flex flex-col"
    >
      {/* Tabs */}
      <div className="flex gap-6 mb-8">
        {tabs.map((tab) => (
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

      {/* Masonry Grid */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="flex gap-5 flex-1 overflow-y-auto pb-8"
        >
          {columns.map((col, colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-5 ${colIdx === 1 ? 'flex-[1.3]' : 'flex-1'}`}>
              {col.map((img, i) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: colIdx * 0.1 + i * 0.08 }}
                  onClick={() => setSelectedImage(selectedImage === img.id ? null : img.id)}
                  className="relative rounded-lg overflow-hidden cursor-pointer group"
                  style={{ height: img.height }}
                >
                  <img 
                    src={img.img} 
                    alt={img.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${img.gradient} mix-blend-multiply opacity-30 group-hover:opacity-10 transition-opacity duration-700`} />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                    <div className="flex justify-between items-end">
                      <div>
                        <h3 className="font-serif text-xl text-white mb-1">{img.title}</h3>
                        <p className="font-sans text-xs text-white/70">{img.desc}</p>
                      </div>
                      <ExternalLink size={16} className="text-white/60" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
