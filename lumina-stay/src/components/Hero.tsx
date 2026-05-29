import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { Search, MapPin, Calendar, Users, Compass, ShieldAlert, Leaf, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MOODS_LIST = [
  { id: 'all', label: 'All Curation', icon: '✦' },
  { id: 'romantic', label: 'Romantic Escapes', icon: '❦' },
  { id: 'wellness', label: 'Holistic & Wellness', icon: '❂' },
  { id: 'solo', label: 'Silent Solitude', icon: '☄' },
  { id: 'family', label: 'Family Enclaves', icon: '⚖' },
  { id: 'business', label: 'Executive Retreats', icon: '⚜' }
];

export default function Hero() {
  const navigate = useNavigate();
  const { searchParams, setSearchParams, selectedMood, setSelectedMood, autoDetectLocation, isLocating } = useLuminaStore();
  const [localLocation, setLocalLocation] = useState(searchParams.location || '');
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const handleLocationDetect = async () => {
    try {
      const locationRes = await autoDetectLocation();
      setLocalLocation(locationRes);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSearchTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!localLocation) {
      setValidationError('Please select a destination sanctuary');
      return;
    }
    setValidationError('');
    
    // Fallback default dates if left empty
    const checkIn = searchParams.checkIn || today;
    const checkOut = searchParams.checkOut || tomorrow;

    setSearchParams({
      location: localLocation,
      checkIn,
      checkOut,
      guests: searchParams.guests || 1
    });

    // Navigate to Search Result
    navigate('/search');
  };

  const selectMoodAndSearch = (moodId: string) => {
    setSelectedMood(moodId);
    navigate('/search');
  };

  const setValidationError = (msg: string) => {
    setErrorMessage(msg);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden pt-32 pb-20">
      
      {/* Background Cinematic Visual in Premium Light Styling */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80"
          alt="Lumina Retreat Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20 scale-102 select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant mesh overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf9f6]/30 via-[#faf9f6]/95 to-[#faf9f6]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f6]/70 via-transparent to-[#faf9f6]/70" />
      </div>

      {/* Aurora Ambient Pastel Orbs */}
      <div className="absolute top-[15%] left-[10%] w-96 h-96 rounded-full bg-blue-100/30 blur-[130px] animate-aurora-1 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-purple-100/40 blur-[140px] animate-aurora-2 pointer-events-none" />
      <div className="absolute top-[40%] right-[20%] w-80 h-80 rounded-full bg-amber-50/50 blur-[120px] pointer-events-none animate-pulse duration-10000" />

      {/* Hero Display Statements */}
      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Premium Invitation Tag */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold-300 bg-white shadow-md shadow-gold-100/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-ping" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-gold-700 font-bold uppercase">
            Exclusive Privilege Booking
          </span>
        </motion.div>

        {/* Cinematic Header Text with Multi-Stop Gradient */}
        <motion.h1 
          className="font-serif text-5xl sm:text-6xl md:text-8xl font-light tracking-tight text-slate-900 mb-6 leading-[1.05]"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.1 }}
        >
          Sanctuaries of the <br className="hidden md:inline" />
          <span className="premium-gradient-text italic font-semibold">Sovereign Traveler</span>
        </motion.h1>

        {/* Fluid Description Paragraph */}
        <motion.p
          className="text-slate-600 font-sans text-base sm:text-lg max-w-2xl tracking-normal leading-relaxed font-light mb-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3 }}
        >
          Discover architectural masterpieces carved in high cliff tunnels or nested inside silent bamboo reserves. Experience carbon-restorative layouts governed by ultimate guest confidentiality.
        </motion.p>

        {/* Global Glassmorphic Search Bar Plate */}
        <motion.div
           initial={{ opacity: 0, y: 25 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.1, delay: 0.4 }}
           className="w-full max-w-4xl"
        >
          <form 
            onSubmit={handleSearchTrigger}
            className="glass-panel p-2.5 rounded-3xl md:rounded-full flex flex-col md:flex-row gap-2 items-center shadow-xl shadow-slate-200/50 border-white"
          >
            {/* Field: Destination */}
            <div className="w-full md:flex-1 relative flex items-center px-4 py-3 md:py-1 group">
              <MapPin className="w-5 h-5 text-gold-500 mr-2.5 shrink-0" />
              <div className="flex flex-col items-start w-full">
                <label className="text-[9px] font-mono font-bold text-slate-400 tracking-wider uppercase">Destination</label>
                <input 
                  type="text"
                  placeholder="Where is your soul seeking?"
                  value={localLocation}
                  onChange={(e) => setLocalLocation(e.target.value)}
                  className="bg-transparent text-slate-800 font-sans text-sm focus:outline-none w-full font-medium placeholder-slate-400 mt-0.5"
                />
              </div>

              {/* Geo Detect Magnet */}
              <button
                type="button"
                onClick={handleLocationDetect}
                disabled={isLocating}
                className="absolute right-3 p-2 rounded-full bg-gold-50 hover:bg-gold-100 text-gold-600 border border-gold-200 active:scale-95 transition-all"
                title="Geolocate luxury surrounding stays"
              >
                <Compass className={`w-4 h-4 ${isLocating ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-slate-200/50" />

            {/* Field: Dates (Check in) */}
            <div className="w-full md:w-36 flex items-center px-4 py-2 group">
              <Calendar className="w-4 h-4 text-gold-500 mr-2.5 shrink-0" />
              <div className="flex flex-col items-start w-full">
                <label className="text-[9px] font-mono font-bold text-slate-400 tracking-wider uppercase">Check In</label>
                <input 
                  type="date"
                  min={today}
                  value={searchParams.checkIn || today}
                  onChange={(e) => setSearchParams({ checkIn: e.target.value })}
                  className="bg-transparent text-slate-800 font-sans text-xs focus:outline-none w-full font-medium mt-0.5 pointer-events-auto [color-scheme:light]"
                />
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-slate-200/50" />

            {/* Field: Dates (Check out) */}
            <div className="w-full md:w-36 flex items-center px-4 py-2 group">
              <Calendar className="w-4 h-4 text-gold-500 mr-2.5 shrink-0" />
              <div className="flex flex-col items-start w-full">
                <label className="text-[9px] font-mono font-bold text-slate-400 tracking-wider uppercase">Check Out</label>
                <input 
                  type="date"
                  min={searchParams.checkIn || today}
                  value={searchParams.checkOut || tomorrow}
                  onChange={(e) => setSearchParams({ checkOut: e.target.value })}
                  className="bg-transparent text-slate-800 font-sans text-xs focus:outline-none w-full font-medium mt-0.5 pointer-events-auto [color-scheme:light]"
                />
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-10 bg-slate-200/50" />

            {/* Field: Guests */}
            <div className="w-full md:w-36 flex items-center px-4 py-2 relative group cursor-pointer" onClick={() => setShowGuestsDropdown(!showGuestsDropdown)}>
              <Users className="w-4 h-4 text-gold-500 mr-2.5 shrink-0" />
              <div className="flex flex-col items-start w-full">
                <span className="text-[9px] font-mono font-bold text-slate-400 tracking-wider uppercase">Guests</span>
                <span className="text-slate-800 text-sm font-semibold mt-0.5">{searchParams.guests} Sovereign{searchParams.guests > 1 ? 's' : ''}</span>
              </div>

              {/* Selector Dropdown Panel - Light Glassmorphic */}
              <AnimatePresence>
                {showGuestsDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-16 left-0 right-0 glass-panel bg-white/95 rounded-2xl p-4 shadow-xl border-slate-200 z-40"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500 font-semibold font-sans">Number of Guests</span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSearchParams({ guests: Math.max(1, searchParams.guests - 1) })}
                          className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-800 hover:border-gold-500 hover:text-gold-600 transition"
                        >
                          -
                        </button>
                        <span className="text-slate-800 w-4 text-center font-bold font-mono text-sm">{searchParams.guests}</span>
                        <button
                          type="button"
                          onClick={() => setSearchParams({ guests: Math.min(8, searchParams.guests + 1) })}
                          className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-800 hover:border-gold-500 hover:text-gold-600 transition"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full md:w-auto md:px-8 py-4 px-6 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold tracking-wider font-sans text-xs uppercase hover:brightness-105 hover:shadow-lg hover:shadow-gold-500/20 active:scale-98 transition-all text-center shrink-0 cursor-pointer"
            >
              Reveal Sanctuaries
            </button>
          </form>

          {/* Error Message */}
          {errorMessage && (
            <p className="text-red-500 font-mono text-xs mt-3.5 flex items-center gap-1.5 justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> {errorMessage}
            </p>
          )}
        </motion.div>

        {/* Curation Moods Array Selector */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1.2, delay: 0.6 }}
           className="mt-16 w-full"
        >
          <div className="text-[10px] font-mono tracking-[0.25em] text-slate-400 font-bold uppercase mb-5">
            FILTER REVELATIONS BY IMMERSIVE MOOD
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto px-4">
            {MOODS_LIST.map((m) => {
              const isSelected = selectedMood === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => selectMoodAndSearch(m.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider flex items-center gap-2 border transition-all duration-300 cursor-pointer ${
                    isSelected 
                      ? 'bg-gold-500/10 text-gold-700 border-gold-300/60 shadow-sm shadow-gold-100' 
                      : 'bg-white/60 text-slate-500 border-slate-200/70 hover:bg-white hover:text-slate-800 hover:border-gold-300/40'
                  }`}
                >
                  <span className="text-gold-550 font-sans text-xs">{m.icon}</span>
                  {m.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Smart Credential Cards (Genuine trust value indicator) */}
        <motion.div 
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left border-t border-slate-200/50 pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.7 }}
        >
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/40 border border-white/60 hover:bg-white/80 transition duration-300 shadow-sm">
            <div className="p-2.5 rounded-xl border border-gold-200 bg-gold-50 text-gold-600">
              <Leaf className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-slate-800 text-xs font-mono font-bold uppercase tracking-wider mb-1">Earth Sanctuary Approved</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-light">Integrated carbon offset indices and environmental protection partnerships at every estate.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/40 border border-white/60 hover:bg-white/80 transition duration-300 shadow-sm">
            <div className="p-2.5 rounded-xl border border-gold-200 bg-gold-50 text-gold-600">
              <HeartHandshake className="w-5 h-5 text-gold-500" />
            </div>
            <div>
              <h4 className="text-slate-800 text-xs font-mono font-bold uppercase tracking-wider mb-1">100% Genuine Care Index</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-light">Our Honest Stay metric provides absolute cost detail disclosures before checking-in.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/40 border border-white/60 hover:bg-white/80 transition duration-300 shadow-sm">
            <div className="p-2.5 rounded-xl border border-gold-200 bg-gold-50 text-gold-600">
              <ShieldAlert className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <h4 className="text-slate-800 text-xs font-mono font-bold uppercase tracking-wider mb-1">Exclusive Sovereign Cover</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-light">24hr helitransit cover, private medical concierge and safe harbor provisions guaranteed.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
