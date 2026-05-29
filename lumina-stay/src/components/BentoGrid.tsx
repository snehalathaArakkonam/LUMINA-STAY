import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { ArrowUpRight, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function BentoGrid() {
  const navigate = useNavigate();
  const { hotels } = useLuminaStore();

  // Find representative hotels
  const santorini = hotels.find(h => h.id === 'h1');
  const tokyo = hotels.find(h => h.id === 'h2');
  const borabora = hotels.find(h => h.id === 'h3');
  const tajlake = hotels.find(h => h.id === 'h5');
  const zighy = hotels.find(h => h.id === 'h6');

  const bentoItems = [
    {
      hotel: borabora,
      title: "Bora Bora",
      subTitle: "Four Seasons Overwater Resort",
      classNames: "md:col-span-2 md:row-span-2 h-[450px] md:h-[520px]",
      badge: "ULTRA PRESTIGE",
      badgeColor: "bg-sky-50/90 text-sky-700 border-sky-300/30",
    },
    {
      hotel: tokyo,
      title: "Tokyo",
      subTitle: "Aman Minimalist Sanctuary",
      classNames: "md:col-span-1 h-[240px] md:h-[248px]",
      badge: "HIDDEN ZEN GEM",
      badgeColor: "bg-emerald-50/90 text-emerald-700 border-emerald-300/30",
    },
    {
      hotel: santorini,
      title: "Santorini",
      subTitle: "Aetheria Cave Domes",
      classNames: "md:col-span-1 h-[240px] md:h-[248px]",
      badge: "ROMANCE SANCTUARY",
      badgeColor: "bg-amber-50/90 text-amber-700 border-amber-300/30",
    },
    {
      hotel: tajlake,
      title: "Udaipur Palaces",
      subTitle: "Taj Lake Palace Sanctuary",
      classNames: "md:col-span-1 h-[240px] md:h-[248px]",
      badge: "HOLISTIC PEAK",
      badgeColor: "bg-rose-50/90 text-rose-700 border-rose-300/30",
    },
    {
      hotel: zighy,
      title: "Oman Dunes",
      subTitle: "Six Senses Zighy Bay",
      classNames: "md:col-span-2 h-[240px] md:h-[248px]",
      badge: "EIP CLUB PRIVATE ACCESS",
      badgeColor: "bg-purple-50/90 text-purple-700 border-purple-300/30",
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-24 relative z-10" id="trending-bento">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
        <div className="text-left">
          <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 uppercase font-bold">
            ✦ HIGH CURATION REVELATIONS
          </span>
          <h2 className="font-serif text-3.5xl md:text-5xl font-light text-slate-950 mt-3 tracking-tight">
            Top Global <span className="italic premium-gradient-text font-bold">Trending Sanctuaries</span>
          </h2>
        </div>
        <p className="text-slate-500 max-w-md font-sans text-sm font-light leading-relaxed text-left">
          The most demanding seasonal properties selected by international curators for superior acoustic preservation, extreme location, and architectural distinction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bentoItems.map((item, index) => {
          if (!item.hotel) return null;
          
          return (
            <motion.div
              key={index}
              onClick={() => navigate(`/hotel/${item.hotel!.id}`)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative rounded-3xl overflow-hidden glass-panel border-white/60 group cursor-pointer shadow-md shadow-slate-100/30 hover:shadow-xl hover:shadow-slate-200/50 ${item.classNames}`}
            >
              {/* Image with slow smooth zoom */}
              <div className="absolute inset-0 z-0">
                <img
                  src={item.hotel.images[0]}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                {/* Visual shade overlay for pristine typography contrast on images */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
                <div className="absolute inset-0 bg-slate-950/10 group-hover:opacity-0 transition duration-500" />
              </div>

              {/* Floating badges */}
              <div className="absolute top-5 left-5 z-20 flex gap-2">
                <span className={`px-3 py-1 rounded-full text-[9px] font-mono tracking-widest font-bold border ${item.badgeColor} backdrop-blur-md shadow-sm`}>
                  {item.badge}
                </span>
                
                {item.hotel.rating >= 4.9 && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold bg-white/90 border border-slate-200 text-gold-700 backdrop-blur-md shadow-sm">
                    <Star className="w-2.5 h-2.5 fill-gold-500 text-gold-500" />
                    {item.hotel.rating}
                  </span>
                )}
              </div>

              {/* Liquid Hover Border overlay */}
              <div className="absolute inset-0 border border-transparent group-hover:border-gold-400/45 rounded-3xl transition-colors duration-700 pointer-events-none z-30" />

              {/* Label Info Content */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end">
                <div className="text-left">
                  <span className="text-[9px] font-mono font-bold uppercase text-gold-300 tracking-widest mb-1 block">
                    {item.hotel.type}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl font-light text-white tracking-tight leading-none mb-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 font-sans text-xs font-light max-w-xs group-hover:text-white transition duration-300">
                    {item.subTitle}
                  </p>
                </div>

                {/* Glass Micro Action link */}
                <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white backdrop-blur-md group-hover:bg-gold-500 group-hover:text-white group-hover:border-gold-500 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
