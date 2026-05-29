import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Compass, Shield, Leaf, HeartHandshake, Star, Sparkles, ArrowRight, Activity } from 'lucide-react';

export default function NearbyHotels() {
  const navigate = useNavigate();
  const { 
    hotels, 
    userLocation, 
    isLocating, 
    autoDetectLocation,
    toggleWishlist,
    isInWishlist
  } = useLuminaStore();

  const handleDetect = async () => {
    try {
      await autoDetectLocation();
    } catch (e) {
      console.error(e);
    }
  };

  // If user location is detected as "Santorini, Greece", we filter Santorini hotels,
  // or default to show nearest premium sanctuaries within flight reach.
  const nearestHotels = React.useMemo(() => {
    if (!userLocation) return [];
    // Filter Greece/Santorini hotels, or list top properties as "nearest sovereign nodes"
    const parsed = userLocation.toLowerCase();
    const matches = hotels.filter(h => 
      h.location.toLowerCase().includes(parsed) || 
      h.country.toLowerCase().includes(parsed)
    );
    // If no perfect match, return the first 3 hotels as nearest coordinates anyway
    return matches.length > 0 ? matches : hotels.slice(0, 3);
  }, [userLocation, hotels]);

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-12 relative z-10" id="nearby-sanctuaries">
      {/* Decorative Aurora background mesh */}
      <div className="absolute inset-0 bg-radial-gradient(at 30% 20%, rgba(191, 161, 95, 0.04) 0px, transparent 60%) pointer-events-none" />

      <div className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border-white/80 bg-white/45 relative overflow-hidden shadow-2xl backdrop-blur-3xl">
        {/* Soft gold glimmer wire inside the glass border */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-300/60 to-transparent" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Coordinates Detection Trigger */}
          <div className="lg:col-span-4 text-left">
            <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 uppercase font-bold flex items-center gap-2 mb-3">
              <Compass className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : 'animate-pulse'}`} /> 
              Sovereign GPS Locator
            </span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-light text-slate-950 tracking-tight leading-tight">
              Aetheria <span className="premium-gradient-text italic font-bold">Proximity Match</span>
            </h2>
            <p className="text-slate-500 text-sm font-sans mt-3 font-light leading-relaxed">
              Activate your coordinates protocol to locate carbon-restorative chateaux and nearest helipads. Verified guest confidentiality is strictly enforced.
            </p>

            {/* Ingress status or action button */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                {!userLocation ? (
                  <motion.button
                    key="detect-btn"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onClick={handleDetect}
                    disabled={isLocating}
                    className="relative group px-6 py-4.5 rounded-full bg-gradient-to-r from-slate-900 to-slate-950 hover:from-gold-600 hover:to-gold-500 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer shadow-lg active:scale-98"
                  >
                    {isLocating ? (
                      <>
                        <Activity className="w-4 h-4 animate-spin text-gold-300" />
                        Scanning secure airpaths...
                      </>
                    ) : (
                      <>
                        <Compass className="w-4 h-4 text-gold-450 group-hover:rotate-45 transition-transform duration-500" />
                        Detect Surrounding Nodes
                      </>
                    )}
                    <span className="absolute -inset-1 rounded-full border border-gold-300/40 opacity-0 group-hover:opacity-100 transition duration-500 animate-pulse" />
                  </motion.button>
                ) : (
                  <motion.div
                    key="detected-badge"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-5.5 rounded-2xl bg-gold-450/10 border border-gold-300 shadow-sm text-left flex flex-col gap-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] font-mono text-gold-700 tracking-widest uppercase font-bold">
                        Secure Connection Active
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-5 h-5 text-gold-650" />
                      <span className="text-slate-950 font-serif text-xl font-light">
                        Located: <span className="premium-gradient-text font-bold italic">{userLocation}</span>
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 mt-1">
                      Matched Aegean air corridor. Helitransfer coverage is live.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Matched Nearest Hotels list */}
          <div className="lg:col-span-8 w-full">
            <AnimatePresence mode="wait">
              {!userLocation ? (
                <motion.div
                  key="no-loc"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl border border-dashed border-slate-250 p-12 bg-white/20 hover:bg-white/45 transition duration-500 text-center flex flex-col items-center justify-center min-h-[340px]"
                >
                  <div className="w-16 h-16 rounded-full bg-white border border-gold-200/50 flex items-center justify-center shadow-md shadow-gold-50/50 mb-4 animate-bounce duration-3000">
                    <Compass className="w-8 h-8 text-gold-500" />
                  </div>
                  <h4 className="font-serif text-xl font-light text-slate-800">Coordinates Sealed</h4>
                  <p className="text-slate-500 text-xs font-sans mt-2.5 max-w-sm leading-relaxed font-light">
                    Your local regional node is currently undisclosed. Tap the indicator to authorize safe-harbor positioning and reveal local chateaux.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="has-loc"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {nearestHotels.map((hotel, index) => {
                    const saved = isInWishlist(hotel.id);
                    // Price Saved Calculation
                    const bestLumina = hotel.platformPrices.find(p => p.isLumina)?.price || hotel.pricePerNight;
                    const externalAvg = Math.round(hotel.platformPrices.filter(p => !p.isLumina).reduce((acc, p) => acc + p.price, 0) / 2);
                    const diff = externalAvg - bestLumina;

                    return (
                      <motion.div
                        key={hotel.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        onClick={() => navigate(`/hotel/${hotel.id}`)}
                        className="group relative rounded-3xl overflow-hidden glass-panel border-white bg-white/80 hover:border-gold-300 shadow-md p-4 flex flex-col justify-between text-left cursor-pointer transition-all duration-400"
                      >
                        {/* Shimmer Border */}
                        <div className="absolute inset-0 border border-transparent group-hover:border-gold-400/40 rounded-3xl transition duration-500 pointer-events-none z-20" />

                        {/* Image Header */}
                        <div className="relative h-44 rounded-2xl overflow-hidden mb-4 shadow-sm shrink-0">
                          <img 
                            src={hotel.images[0]} 
                            alt={hotel.name} 
                            className="w-full h-full object-cover group-hover:scale-104 transition duration-1000 ease-out"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent pointer-events-none" />
                          
                          {/* Top-Right Heart Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(hotel.id);
                            }}
                            className="absolute top-3 right-3 p-2.5 rounded-full bg-white/95 hover:bg-white text-slate-600 border border-slate-100 active:scale-95 shadow-md transition duration-300"
                          >
                            <Star className={`w-3.5 h-3.5 ${saved ? 'fill-gold-500 text-gold-500 scale-110 animate-pulse' : 'text-slate-400 hover:text-slate-800'}`} />
                          </button>

                          {/* Floating Nearest Distance Badge */}
                          <div className="absolute bottom-3 left-3 bg-white/90 border border-slate-205 py-1 px-2.5 rounded-lg text-[9px] font-mono tracking-widest font-bold text-slate-700 backdrop-blur-md shadow-xs flex items-center gap-1">
                            <Compass className="w-3 h-3 text-gold-550 shrink-0" />
                            Match: Nearest Property
                          </div>
                        </div>

                        {/* Description */}
                        <div>
                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <span className="text-[8px] font-mono text-gold-600 uppercase tracking-widest font-bold block mb-0.5">{hotel.type}</span>
                              <h4 className="text-slate-950 font-serif text-sm font-bold truncate max-w-[200px] leading-tight mt-0.5 group-hover:text-gold-600 transition-colors duration-300">{hotel.name}</h4>
                              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono mt-1 font-medium">
                                <Compass className="w-3 h-3 text-gold-550 shrink-0" />
                                {hotel.location}, {hotel.country}
                              </div>
                            </div>
                            <span className="text-xs font-mono font-bold text-slate-800 flex items-center gap-0.5">★ {hotel.rating}</span>
                          </div>
                          
                          <p className="text-slate-500 text-xs font-sans font-light mt-1.5 leading-relaxed line-clamp-1">
                            {hotel.tagline}
                          </p>

                          {/* 4. Safety Score, Cleanliness Score, and Value for Money Score PROGRESS Gauges */}
                          <div className="flex flex-col gap-2 mt-4.5 border-t border-slate-100 pt-4.5 mb-1 bg-slate-50/50 p-2.5 rounded-xl border border-slate-200/50">
                            {/* Safety Score */}
                            <div>
                              <div className="flex justify-between text-[8px] font-mono font-bold uppercase tracking-wider mb-1">
                                <span className="flex items-center gap-1 text-slate-600"><Shield className="w-3 h-3 text-gold-500 shrink-0" /> Safe-Harbor Security</span>
                                <span className="text-slate-900">{hotel.safetyScore}%</span>
                              </div>
                              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-gold-400 to-gold-600 h-1 rounded-full" style={{ width: `${hotel.safetyScore}%` }} />
                              </div>
                            </div>
                            {/* Cleanliness / Eco Index */}
                            <div>
                              <div className="flex justify-between text-[8px] font-mono font-bold uppercase tracking-wider mb-1">
                                <span className="flex items-center gap-1 text-slate-600"><Leaf className="w-3 h-3 text-emerald-600 shrink-0" /> Bio Cleanliness / Offset</span>
                                <span className="text-slate-900">{hotel.sustainabilityScore}%</span>
                              </div>
                              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-1 rounded-full" style={{ width: `${hotel.sustainabilityScore}%` }} />
                              </div>
                            </div>
                            {/* Value for Money / Honest Stay Score */}
                            <div>
                              <div className="flex justify-between text-[8px] font-mono font-bold uppercase tracking-wider mb-1">
                                <span className="flex items-center gap-1 text-slate-600"><HeartHandshake className="w-3 h-3 text-sky-600 shrink-0" /> Integrity Price Value</span>
                                <span className="text-slate-900">{hotel.honestStayScore}/100</span>
                              </div>
                              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-sky-450 to-indigo-550 h-1 rounded-full" style={{ width: `${hotel.honestStayScore}%` }} />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Pricing & CTA */}
                        <div className="border-t border-slate-100 pt-3.5 mt-3.5 flex justify-between items-end gap-3 shrink-0">
                          <div>
                            <span className="text-[8px] font-mono text-slate-400 font-bold block uppercase mb-0.5">Sovereign Direct Rate</span>
                            <div className="flex items-baseline gap-1">
                              <span className="text-base font-bold font-mono text-slate-900">${bestLumina}</span>
                              <span className="text-[9px] text-slate-450 font-mono">/nt</span>
                            </div>
                          </div>
                          
                          {diff > 0 && (
                            <span className="text-[9px] font-mono font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 rounded px-1.5 py-0.5 shadow-xs">
                              🏆 Save ${diff}
                            </span>
                          )}

                          <span className="text-[10px] font-mono tracking-wider font-bold text-gold-600 uppercase group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                            Reveal <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
