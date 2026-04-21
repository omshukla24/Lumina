import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Vestibule from './pages/Vestibule';
import Oracle from './pages/Oracle';
import Gallery from './pages/Gallery';
import Atlas from './pages/Atlas';
import Sanctuary from './pages/Sanctuary';
import Collection from './pages/Collection';
import Persona from './pages/Persona';
import Fortune from './pages/Fortune';
import Arcade from './pages/Arcade';
import Voice from './pages/Voice';
import { useTheme } from './context/ThemeContext';
import Loader from './components/Loader';
import ApiKeyModal from './components/ApiKeyModal';
import { useState, useEffect } from 'react';
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Vestibule />} />
        <Route path="/oracle" element={<Oracle />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/atlas" element={<Atlas />} />
        <Route path="/sanctuary" element={<Sanctuary />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/persona" element={<Persona />} />
        <Route path="/voice" element={<Voice />} />
        <Route path="/fortune" element={<Fortune />} />
        <Route path="/arcade" element={<Arcade />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [showApiModal, setShowApiModal] = useState(false);

  useEffect(() => {
    const handleApiKeyRequired = () => setShowApiModal(true);
    window.addEventListener('lumina-api-key-required', handleApiKeyRequired);
    return () => window.removeEventListener('lumina-api-key-required', handleApiKeyRequired);
  }, []);
  
  return (
    <Router>
      <ApiKeyModal 
        isOpen={showApiModal} 
        onClose={() => setShowApiModal(false)}
        onKeySubmitted={() => setShowApiModal(false)}
      />
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <div className={`flex h-screen w-screen overflow-hidden relative selection:bg-luma-gold/30 transition-all duration-700 ray-bg ${
        loading ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'
      } ${
        theme === 'dark' ? 'bg-[#0D0D0D] text-[#E8E8E8]' : 'bg-luma-bg text-luma-obsidian'
      }`}>
        {/* Primary ambient gradient */}
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
          theme === 'dark' 
            ? 'bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.04)_0%,transparent_60%)]'
            : 'bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.08)_0%,transparent_60%)]'
        }`} />
        {/* Secondary ambient — bottom-left warm fill */}
        <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
          theme === 'dark' 
            ? 'bg-[radial-gradient(ellipse_at_20%_80%,rgba(159,141,235,0.03)_0%,transparent_50%)]'
            : 'bg-[radial-gradient(ellipse_at_20%_80%,rgba(212,175,55,0.04)_0%,transparent_50%)]'
        }`} />
        {/* Specular edge highlight — simulated ceiling light */}
        <div className={`absolute top-0 left-[240px] right-0 h-[1px] pointer-events-none ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-transparent via-white/5 to-transparent'
            : 'bg-gradient-to-r from-transparent via-luma-gold/10 to-transparent'
        }`} />
        
        <Sidebar />
        
        <main className="flex-1 relative z-10 overflow-x-hidden overflow-y-auto">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;
