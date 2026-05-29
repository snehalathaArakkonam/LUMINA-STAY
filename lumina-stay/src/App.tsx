import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NearbyHotels from './components/NearbyHotels';
import BentoGrid from './components/BentoGrid';
import SearchPage from './components/SearchPage';
import HotelDetail from './components/HotelDetail';
import BookingFlow from './components/BookingFlow';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Globe, Shield, Activity, HelpCircle } from 'lucide-react';
// @ts-ignore
import appIcon from './assets/images/app_icon_1780051191027.png';

// Wrapper to enable Framer Motion exit/entry animations based on current path location
function AnimatedViews() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        {/* LANDING PAGE ROUTE */}
        <Route 
          path="/" 
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <NearbyHotels />
              <BentoGrid />
            </motion.div>
          } 
        />
        
        {/* ADVANCED DISCOVERY CARDS */}
        <Route 
          path="/search" 
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <SearchPage />
            </motion.div>
          } 
        />

        {/* DETAILED SANCTUARY PAGE */}
        <Route 
          path="/hotel/:id" 
          element={
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <HotelDetail />
            </motion.div>
          } 
        />

        {/* RESERVATION CHECKOUT WIZARD */}
        <Route 
          path="/booking" 
          element={
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <BookingFlow />
            </motion.div>
          } 
        />

        {/* PORTAL CONTROLLER */}
        <Route 
          path="/dashboard" 
          element={
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <Dashboard />
            </motion.div>
          } 
        />

        {/* SECURE AUTH GATES */}
        <Route 
          path="/auth" 
          element={
            <motion.div
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
            >
              <Auth />
            </motion.div>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div className="relative min-h-screen text-slate-850 flex flex-col justify-between selection:bg-gold-500/35 selection:text-white">
        
        {/* Exquisite Top Bar Menu */}
        <Navbar />

        {/* Animated Applet Views */}
        <main className="flex-grow">
          <AnimatedViews />
        </main>

        {/* HIGH-END MINIMALIST FOOTER (Requested Premium Look) */}
        <footer className="border-t border-slate-200/60 bg-white/45 py-14 px-6 select-none relative z-20 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 text-left">
            
            {/* Logo/Identity */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <img 
                  src={appIcon} 
                  alt="Lumina Stay Logo" 
                  className="w-6 h-6 rounded-md border border-gold-300 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <span className="text-sm font-bold tracking-[0.2em] text-slate-900">LUMINA STAY</span>
              </div>
              <span className="text-[9px] font-mono tracking-widest text-gold-600 uppercase mt-0.5 font-bold">SOVEREIGN GLOBAL CURATIONS</span>
              <p className="text-slate-500 text-xs font-sans mt-3 max-w-sm font-light leading-relaxed">
                A highly selective, elite league of silent, carbon-restorative chateaux and sensory sanctuaries operated under absolute guest confidentiality rules.
              </p>
            </div>

            {/* Premium quick-links lists */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-3 font-bold">Provisions</h4>
                <ul className="flex flex-col gap-2 text-xs text-slate-500 font-sans font-light">
                  <li className="hover:text-gold-600 transition cursor-pointer">International Concierge</li>
                  <li className="hover:text-gold-400 transition cursor-pointer">Helitransit Coverage</li>
                  <li className="hover:text-gold-400 transition cursor-pointer">Sovereign Vault Lines</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-3 font-bold">Commitments</h4>
                <ul className="flex flex-col gap-2 text-xs text-slate-500 font-sans font-light">
                  <li className="hover:text-gold-600 transition cursor-pointer">Carbon Offset Index</li>
                  <li className="hover:text-gold-400 transition cursor-pointer">Honest Stay Code</li>
                  <li className="hover:text-gold-400 transition cursor-pointer">Wilderness Grants</li>
                </ul>
              </div>
              <div className="hidden sm:block">
                <h4 className="text-[10px] font-mono text-slate-450 uppercase tracking-widest mb-3 font-bold">Global Sovereignty</h4>
                <div className="flex items-center gap-2 text-slate-500 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-205 shadow-xs">
                  <Shield className="w-3.5 h-3.5 text-gold-650 shrink-0" />
                  <span className="text-[9px] font-mono leading-none font-bold">Strictly Confidential</span>
                </div>
              </div>
            </div>

          </div>

          {/* Copyable tags split */}
          <div className="max-w-7xl mx-auto border-t border-slate-200/60 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-left text-[10px] font-mono text-slate-455 gap-4">
            <span>© 2026 LUMINA STAY, Inc. All sovereign covenants and airport helipads registered.</span>
            <div className="flex gap-4">
              <span className="hover:text-gold-600 transition cursor-pointer">CONCIERGE PROTOCOL v4.12</span>
              <span>•</span>
              <span className="hover:text-gold-600 transition cursor-pointer">SAFE HARBOR GUARANTEES</span>
            </div>
          </div>
        </footer>

      </div>
    </HashRouter>
  );
}
