import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { Hotel } from '../types';
import { Heart, Star, Compass, Leaf, ShieldAlert, Sparkles, Scale, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HotelCardProps {
  hotel: Hotel;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useLuminaStore();
  
  const favorite = isInWishlist(hotel.id);
  const bestLuminaPriceObj = hotel.platformPrices.find(p => p.isLumina);
  const externalAverage = Math.round(
    hotel.platformPrices.filter(p => !p.isLumina).reduce((acc, p) => acc + p.price, 0) / 2
  );
  
  const priceSaved = externalAverage - (bestLuminaPriceObj?.price || hotel.pricePerNight);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(hotel.id);
  };

  return (
    <motion.div
      onClick={() => navigate(`/hotel/${hotel.id}`)}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="group relative rounded-3xl overflow-hidden glass-panel border-white/80 hover:border-gold-400/40 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 cursor-pointer flex flex-col md:flex-row h-auto md:h-72 w-full p-3.5 gap-6 shadow-sm"
    >
      {/* Floating Badges */}
      <div className="absolute top-6 left-6 z-20 flex gap-2">
        {hotel.isHiddenGem && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider bg-orange-50/95 border border-orange-200 text-orange-700 shadow-sm backdrop-blur-md">
            <Sparkles className="w-2.5 h-2.5" /> HIDDEN GEM
          </span>
        )}
        {hotel.isBestValue && (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider bg-amber-50/95 border border-amber-200 text-amber-700 shadow-sm backdrop-blur-md">
            <Scale className="w-2.5 h-2.5" /> BEST EXCLUSIVE VALUE
          </span>
        )}
      </div>

      {/* Hotel Visual Media Section */}
      <div className="relative w-full md:w-80 h-48 md:h-full rounded-2xl overflow-hidden shrink-0 z-10 shadow-sm">
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Soft edge shadow details for bottom description legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/10" />
        
        {/* Floating Heart Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3.5 right-3.5 p-2.5 rounded-full border border-slate-200/50 bg-white/90 hover:bg-white text-slate-600 shadow-md transition-all active:scale-95 duration-300"
        >
          <Heart 
            className={`w-3.5 h-3.5 transition-all ${favorite ? 'fill-red-500 text-red-500 scale-110' : 'text-slate-500 hover:text-slate-800'}`} 
          />
        </button>

        {/* Location badge */}
        <div className="absolute bottom-3.5 left-3.5 bg-white/90 border border-slate-200/50 shadow-sm rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-[9px] font-mono font-bold text-slate-705 backdrop-blur-md">
          <Compass className="w-3 h-3 text-gold-600" />
          {hotel.location}, {hotel.country}
        </div>
      </div>

      {/* Information Core Details */}
      <div className="flex-1 flex flex-col justify-between py-1.5 text-left">
        <div>
          <div className="flex justify-between items-start gap-4 mb-2">
            <div>
              <span className="text-[10px] font-mono text-gold-600 uppercase tracking-widest block font-bold mb-0.5">
                {hotel.type}
              </span>
              <h3 className="font-serif text-xl md:text-2.5xl font-light text-slate-950 group-hover:text-gold-600 transition tracking-tight">
                {hotel.name}
              </h3>
            </div>

            {/* Rating Display */}
            <div className="flex items-center gap-1 bg-white border border-slate-200 p-2 rounded-xl font-mono text-xs text-slate-700 shrink-0 shadow-sm">
              <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500 shrink-0" />
              <span className="font-bold text-slate-900 text-[11px]">{hotel.rating}</span>
              <span className="text-slate-400 text-[9px]">({hotel.reviewsCount})</span>
            </div>
          </div>

          <p className="text-slate-600 text-xs md:text-sm font-light leading-relaxed max-w-xl line-clamp-2 md:line-clamp-3">
            {hotel.description}
          </p>

          {/* Smart Safety, Cleanliness, and Value Scores indicators */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4.5 bg-slate-50/50 p-2.5 rounded-xl border border-slate-205/60">
            <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-slate-600" title="Proactive Guest & Safe Harbor Security Index">
              <ShieldAlert className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Safety: {hotel.safetyScore}%</span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-slate-600" title="Carbon & Bio Cleanliness Preservation index">
              <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Cleanliness: {hotel.sustainabilityScore}%</span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-slate-600" title="Integrity Pricing & Value index">
              <Compass className="w-3.5 h-3.5 text-gold-600 shrink-0" />
              <span>Value for Money: {hotel.honestStayScore}/100</span>
            </div>
          </div>
        </div>

        {/* Price & Primary Call-To-Action */}
        <div className="border-t border-slate-200/50 mt-4 pt-4 flex items-center justify-between gap-3">
          {/* Platform comparisons panel */}
          <div className="flex items-center gap-4">
            <div className="text-left">
              <div className="text-[9px] font-mono text-gold-600 font-bold tracking-wider uppercase mb-0.5">
                ✧ LUMINA EXCLUSIVE Price
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold font-mono text-slate-950">${bestLuminaPriceObj?.price || hotel.pricePerNight}</span>
                <span className="text-[10px] text-slate-400">/ night</span>
              </div>
            </div>

            {priceSaved > 0 && (
              <div className="hidden sm:block text-left px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-150">
                <span className="text-[8px] font-mono font-bold text-emerald-700 uppercase tracking-widest block">Privilege Saving</span>
                <span className="text-xs font-bold text-emerald-805 font-mono">+ Save ${priceSaved}/nt</span>
              </div>
            )}
          </div>

          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-400 bg-white hover:bg-gold-500 hover:text-white hover:border-gold-500 text-gold-700 text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-sm cursor-pointer">
            Reveal Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
