import React, { useState, useMemo } from 'react';
import { useLuminaStore } from '../store';
import HotelCard from './HotelCard';
import { Map, List, Star, SlidersHorizontal, Trash2, Globe, Shield, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const ALL_AMENITIES_LIST = [
  "Private Butler Service",
  "Private Heliport",
  "Volcanic Heated Spa Pool",
  "Private Forest Thermal Springs",
  "Michelin Traditional Kaiseki",
  "Underwater Tasting Cellar",
  "Private Submersible Sea-Glider"
];

export default function SearchPage() {
  const navigate = useNavigate();
  const { hotels, searchParams, setSearchParams, selectedMood, setSelectedMood, filters, setFilterPriceRange, setFilterMinRating, toggleFilterAmenity, clearFilters } = useLuminaStore();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [localSearchVal, setLocalSearchVal] = useState(searchParams.location || '');
  const [selectedMapHotel, setSelectedMapHotel] = useState<string | null>(null);

  // Filter list computing
  const filteredHotels = useMemo(() => {
    return hotels.filter(hotel => {
      // 1. Location match
      if (searchParams.location) {
        const query = searchParams.location.toLowerCase();
        const hotelLoc = hotel.location.toLowerCase();
        const hotelCountry = hotel.country.toLowerCase();
        const hotelName = hotel.name.toLowerCase();
        if (!hotelLoc.includes(query) && !hotelCountry.includes(query) && !hotelName.includes(query)) {
          return false;
        }
      }

      // 2. Mood match
      if (selectedMood !== 'all') {
        if (!hotel.moods.includes(selectedMood)) {
          return false;
        }
      }

      // 3. Price match
      if (hotel.pricePerNight < filters.priceRange[0] || hotel.pricePerNight > filters.priceRange[1]) {
        return false;
      }

      // 4. Rating match
      if (hotel.rating < filters.minRating) {
        return false;
      }

      // 5. Amenities match
      if (filters.selectedAmenities.length > 0) {
        const hasAll = filters.selectedAmenities.every(amenity => hotel.amenities.includes(amenity));
        if (!hasAll) return false;
      }

      return true;
    });
  }, [hotels, searchParams.location, selectedMood, filters]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ location: localSearchVal });
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto z-10">
      
      {/* Background Ambience Aura */}
      <div className="absolute top-[8%] right-[15%] w-96 h-96 rounded-full bg-gold-200/10 blur-[120px] pointer-events-none" />

      {/* Header Grid */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14 border-b border-slate-200/50 pb-8 text-left">
        <div>
          <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 uppercase font-bold">
            ✦ HIGH SELECTION RESERVOIR
          </span>
          <h1 className="font-serif text-3.5xl md:text-5xl font-light text-slate-950 mt-1 pb-1 tracking-tight">
            Explore <span className="premium-gradient-text italic font-bold">Sovereign Sanctuaries</span>
          </h1>
          <p className="text-slate-500 text-sm font-sans mt-2 font-light">
            {filteredHotels.length} exquisite destinations curated with supreme acoustic silence, thermal baths & extreme care.
          </p>
        </div>

        {/* List vs Map Switcher */}
        <div className="flex bg-white border border-slate-200/80 p-1.5 rounded-full shadow-md items-center text-xs font-mono">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${viewMode === 'list' ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <List className="w-3.5 h-3.5" /> List View
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${viewMode === 'map' ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Map className="w-3.5 h-3.5" /> GPS Coordinates
          </button>
        </div>
      </div>

      {/* Primary Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDE FILTERS GLASS CONTROL - LEFT */}
        <div className="lg:col-span-1 flex flex-col gap-6 text-left">
          
          {/* Quick Search Card */}
          <form onSubmit={handleSearchSubmit} className="glass-panel p-5 rounded-2xl border-white/60 shadow-sm">
            <h3 className="text-[10px] font-mono text-slate-400 font-bold tracking-wider uppercase mb-3 text-left">Search Region</h3>
            <div className="relative flex items-center">
              <input 
                type="text" 
                placeholder="Search world, city, hotel..."
                value={localSearchVal}
                onChange={(e) => setLocalSearchVal(e.target.value)}
                className="w-full bg-white border border-slate-200 p-3 pr-14 text-xs rounded-xl focus:outline-none focus:border-gold-450 focus:ring-1 focus:ring-gold-300 text-slate-800 font-medium tracking-wide placeholder-slate-400 shadow-inner"
              />
              <button type="submit" className="absolute right-1.5 px-3.5 py-1.5 bg-gold-50 border border-gold-200 hover:bg-gold-500 hover:text-white hover:border-gold-500 text-gold-700 transition font-sans text-xs font-bold rounded-lg cursor-pointer">
                Go
              </button>
            </div>
          </form>

          {/* Advanced Filter Panel */}
          <div className="glass-panel p-6 rounded-3xl border-white/70 flex flex-col gap-6 relative shadow-sm">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <span className="text-sm font-semibold tracking-wider font-sans text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gold-600" /> Advanced Options
              </span>
              <button 
                onClick={clearFilters}
                className="text-[10px] font-mono text-slate-400 hover:text-red-500 transition flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" /> Clear
              </button>
            </div>

            {/* Slider: Price per night */}
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest mb-3">Price Rate / Night</span>
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-2 font-bold">
                <span>$500</span>
                <span>$3,000+</span>
              </div>
              <input 
                type="range"
                min="500"
                max="3000"
                step="50"
                value={filters.priceRange[1]}
                onChange={(e) => setFilterPriceRange([filters.priceRange[0], parseInt(e.target.value)])}
                className="w-full cursor-pointer accent-gold-500 h-1 bg-slate-200 rounded-lg outline-none"
              />
              <div className="mt-2 text-right">
                <span className="text-[10px] font-mono text-gold-600 font-bold">Limit: </span>
                <span className="text-sm font-mono font-bold text-slate-900">${filters.priceRange[1]}</span>
              </div>
            </div>

            {/* Slider: Min Ratings */}
            <div className="flex flex-col border-t border-slate-100 pt-5">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest mb-3">Minimum Rating Index</span>
              <div className="flex gap-2">
                {[4.5, 4.8, 4.9, 4.95].map((rate) => {
                  const isMatch = filters.minRating === rate;
                  return (
                    <button
                      key={rate}
                      onClick={() => setFilterMinRating(rate)}
                      className={`flex-1 py-2 rounded-xl border text-xs font-mono font-bold transition cursor-pointer ${
                        isMatch 
                          ? 'bg-gold-500/10 text-gold-700 border-gold-300 shadow-sm shadow-gold-50' 
                          : 'bg-white text-slate-500 border-slate-200 hover:border-gold-300/50 hover:text-slate-800 shadow-inner'
                      }`}
                    >
                      ★ {rate}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selector list: Core Luxury Amenities */}
            <div className="flex flex-col border-t border-slate-100 pt-5">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest mb-3">Elite Privilege Amenities</span>
              <div className="flex flex-col gap-2">
                {ALL_AMENITIES_LIST.map((amenity) => {
                  const isSelected = filters.selectedAmenities.includes(amenity);
                  return (
                    <label 
                      key={amenity}
                      onClick={() => toggleFilterAmenity(amenity)}
                      className="flex items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group transition py-1 text-left"
                    >
                      <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition ${
                        isSelected 
                          ? 'border-gold-500 bg-gold-500/10 text-gold-700 font-bold' 
                          : 'border-slate-200 bg-white group-hover:border-gold-300'
                      }`}>
                        {isSelected && <span className="text-[9px]">✓</span>}
                      </div>
                      <span className="font-light">{amenity}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Trust badge */}
            <div className="border-t border-slate-100 pt-5 flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-gold-600 shrink-0" />
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-normal text-left">
                All Lumina Stays maintain verified 95%+ Honest Booking metrics.
              </span>
            </div>
          </div>
        </div>

        {/* CONTAINER WORKSPACE VIEWPORT - RIGHT */}
        <div className="lg:col-span-3">
          
          <AnimatePresence mode="wait">
            
            {/* VIEW MODE 1: LIST DIRECT */}
            {viewMode === 'list' && (
              <motion.div
                key="list-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                {filteredHotels.length > 0 ? (
                  filteredHotels.map((hotel) => (
                    <div key={hotel.id}>
                      <HotelCard hotel={hotel} />
                    </div>
                  ))
                ) : (
                  <div className="glass-panel rounded-3xl p-16 text-center border-white/60 shadow-sm bg-white/60">
                    <Globe className="w-10 h-10 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-serif text-slate-800 font-light">No Sanctuaries Match Your Criteria</h3>
                    <p className="text-slate-500 text-xs font-sans mt-2 max-w-sm mx-auto font-light leading-relaxed">
                      Lumina Stay maintains a highly selective, exclusive reservoir. Try clearing filters or reducing your minimum rating index.
                    </p>
                    <button 
                      onClick={clearFilters}
                      className="mt-6 px-6 py-2.5 rounded-full border border-gold-400 bg-white hover:bg-gold-500 hover:text-white hover:border-gold-500 text-gold-700 transition font-sans text-xs uppercase font-bold tracking-wider shadow-sm cursor-pointer"
                    >
                      Reset Filter Search
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* VIEW MODE 2: ADVANCED VECTOR GRAPHIC MAP VISUAL */}
            {viewMode === 'map' && (
              <motion.div
                key="map-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[600px] w-full relative rounded-3xl overflow-hidden glass-panel border-white/70 p-4 flex flex-col justify-between shadow-sm bg-slate-50/50"
              >
                {/* Simulated Majestic Global Luxury Cartesian Grid */}
                <div className="absolute inset-0 bg-slate-100/40 z-0 opacity-80" />
                
                {/* SVG beautiful grid matrix layout representing technical flight route mapping */}
                <div className="absolute inset-0 z-0">
                  <svg width="100%" height="100%" className="opacity-45">
                    <defs>
                      <pattern id="cartesian-grid-light" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#cartesian-grid-light)" />
                    
                    {/* Glowing coordinate concentric orbits */}
                    <circle cx="50%" cy="50%" r="200" fill="none" stroke="rgba(191,161,95,0.12)" strokeWidth="1" strokeDasharray="5,5" className="animate-[spin_120s_linear_infinite]" />
                    <circle cx="50%" cy="50%" r="350" fill="none" stroke="rgba(191,161,95,0.08)" strokeWidth="1" strokeDasharray="10,5" className="animate-[spin_200s_linear_infinite_reverse]" />
                    
                    {/* Simulated flight route paths connecting luxury properties */}
                    <path d="M 120 150 Q 300 280 500 220 T 800 450" fill="none" stroke="rgba(191,161,95,0.2)" strokeWidth="1.2" strokeDasharray="4,4" />
                    <path d="M 220 400 Q 420 180 600 320" fill="none" stroke="rgba(191,161,95,0.15)" strokeWidth="1.2" strokeDasharray="4,4" />
                  </svg>
                </div>

                {/* Map Floating Guides */}
                <div className="relative z-10 flex justify-between items-center bg-white/95 border border-slate-200/80 rounded-2xl p-4 shadow-md backdrop-blur-md">
                  <div className="text-left">
                    <span className="text-[9px] font-mono text-gold-600 uppercase tracking-widest font-bold block mb-0.5">SOVEREIGN GPS COORDINATOR</span>
                    <h4 className="text-slate-800 text-xs font-sans font-bold">Interactive Planetary Luxury Nodes</h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 font-bold">
                    Showing {filteredHotels.length} Active Nodes
                  </span>
                </div>

                {/* COORDINATE PLACEMENT MATRIX */}
                {/* Seeding absolute positions over our cartesian flight slate */}
                <div className="relative flex-1 z-10 w-full min-h-[350px]">
                  {filteredHotels.map((h, i) => {
                    const positions: { [key: string]: { top: string, left: string } } = {
                      h1: { top: "35%", left: "45%" }, // Santorini
                      h2: { top: "45%", left: "75%" }, // Tokyo
                      h3: { top: "72%", left: "88%" }, // Bora Bora
                      h4: { top: "54%", left: "58%" }, // Udaipur (Oberoi)
                      h5: { top: "56%", left: "56%" }, // Udaipur (Taj Lake Palace)
                      h6: { top: "48%", left: "62%" }, // Six Senses Zighy Bay (Oman)
                    };

                    const pos = positions[h.id] || { top: `${30 + (i * 12)}%`, left: `${15 + (i * 14)}%` };
                    const isSelected = selectedMapHotel === h.id;

                    return (
                      <div 
                        key={h.id}
                        className="absolute"
                        style={{ top: pos.top, left: pos.left }}
                      >
                        {/* Glowing elegant light theme pin indicator */}
                        <div className="relative flex items-center justify-center">
                          {isSelected && (
                            <span className="absolute block w-10 h-10 rounded-full bg-gold-500/25 border border-gold-400 animate-ping duration-1000" />
                          )}
                          <button
                            onClick={() => setSelectedMapHotel(isSelected ? null : h.id)}
                            className={`w-6 h-6 rounded-full flex items-center justify-center border font-mono text-[9px] font-bold cursor-pointer transition-all ${
                              isSelected 
                                ? 'bg-gold-500 text-white border-white font-bold scale-115 shadow-[0_4px_15px_rgba(191,161,95,0.4)]' 
                                : 'bg-white text-gold-700 border-gold-300 shadow-sm hover:border-gold-500 hover:scale-110 shadow-slate-200'
                            }`}
                          >
                            {i + 1}
                          </button>

                          {/* Pin details floating box tooltips */}
                          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/95 border border-slate-205 rounded-xl p-3 shadow-xl backdrop-blur-xl w-48 text-left transition-all duration-300 pointer-events-none ${
                            isSelected ? 'opacity-100 translate-y-0 scale-100 visible z-30' : 'opacity-0 translate-y-2 scale-95 invisible'
                          }`}>
                            <span className="text-[8px] font-mono text-gold-600 font-bold tracking-wider block uppercase mb-0.5">{h.type}</span>
                            <h5 className="text-slate-950 text-xs font-bold leading-tight mb-1 truncate">{h.name}</h5>
                            <div className="flex justify-between items-baseline mt-1.5 border-t border-slate-100 pt-1.5">
                              <span className="text-xs font-mono text-slate-900 font-bold">${h.pricePerNight}</span>
                              <span className="text-[9px] text-slate-500 flex items-center gap-0.5 font-mono font-semibold">
                                ★ {h.rating}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Dedicated Map Hotel summary panel on select */}
                <div className="relative z-10 w-full min-h-[140px] flex items-center">
                  <AnimatePresence mode="wait">
                    {selectedMapHotel ? (
                      (() => {
                        const h = hotels.find(item => item.id === selectedMapHotel);
                        if (!h) return null;
                        return (
                          <motion.div
                            key={h.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 12 }}
                            onClick={() => navigate(`/hotel/${h.id}`)}
                            className="bg-white/95 border border-gold-300/40 rounded-2xl p-4.5 flex gap-4 w-full cursor-pointer hover:border-gold-500 transition-all duration-300 shadow-xl text-left"
                          >
                            <img 
                              src={h.images[0]} 
                              alt={h.name} 
                              className="w-20 h-20 object-cover rounded-xl shadow-sm"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start">
                                  <div>
                                    <span className="text-[8px] font-mono text-gold-600 uppercase tracking-widest font-bold">{h.type}</span>
                                    <h4 className="text-slate-950 text-sm font-bold mt-0.5 leading-none">{h.name}</h4>
                                  </div>
                                  <span className="text-xs text-gold-600 font-mono font-bold flex items-center gap-0.5">★ {h.rating}</span>
                                </div>
                                <p className="text-slate-500 text-xs font-sans mt-1 line-clamp-1 font-light leading-relaxed">
                                  {h.description}
                                </p>
                              </div>

                              <div className="flex justify-between items-baseline pt-2.5 border-t border-slate-100 mt-2.5">
                                <div className="flex items-baseline gap-1">
                                  <span className="text-slate-400 text-[10px] font-bold uppercase font-mono">Privilege Access:</span>
                                  <span className="text-xs text-slate-900 font-mono font-bold">${h.pricePerNight} / night</span>
                                </div>
                                <span className="text-[10px] text-gold-600 font-mono tracking-widest font-bold uppercase">Inspect Details ➜</span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })()
                    ) : (
                      <div className="border border-slate-200/80 bg-white/40 rounded-2xl p-6 text-center w-full z-10 shadow-inner">
                        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest">SELECT ANY GPS PINNODE ABOVE TO REVEAL SPECIFICS</span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
