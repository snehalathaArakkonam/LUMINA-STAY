import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { 
  Star, Heart, ShieldAlert, Compass, Leaf, Calendar, 
  CheckCircle, ArrowLeft, ChevronLeft, ChevronRight, Sparkles, AlertTriangle, Car, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function HotelDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { hotels, startBookingFlow, toggleWishlist, isInWishlist, searchParams } = useLuminaStore();
  
  // Find current hotel
  const hotel = useMemo(() => hotels.find(h => h.id === id), [hotels, id]);

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const checkInVal = searchParams.checkIn || today;
  const checkOutVal = searchParams.checkOut || tomorrow;
  const guestsVal = searchParams.guests || 1;

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center px-6 text-center pt-24">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
        <h2 className="font-serif text-2xl text-slate-800 font-bold">Sanctuary Not Found</h2>
        <p className="text-slate-500 text-sm mt-2 max-w-sm font-light">
          This exclusive ledger code does not match any current Lumina properties. It may have been booked out by VIP sovereigns.
        </p>
        <button 
          onClick={() => navigate('/search')}
          className="mt-6 px-6 py-2.5 rounded-full border border-gold-400 hover:bg-gold-500 hover:text-white text-gold-700 transition font-sans text-xs uppercase font-bold"
        >
          Return to Sanctuaries
        </button>
      </div>
    );
  }

  // Calculate reservation booking date durations
  const daysSelected = useMemo(() => {
    const diff = new Date(checkOutVal).getTime() - new Date(checkInVal).getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [checkInVal, checkOutVal]);

  const defaultRoom = hotel.rooms[0];
  const activeRoom = hotel.rooms.find(r => r.id === selectedRoomId) || defaultRoom;

  const reservationCost = activeRoom.pricePerNight * daysSelected;
  const isFavorite = isInWishlist(hotel.id);

  const externalAverage = useMemo(() => {
    return Math.round(
      hotel.platformPrices.filter(p => !p.isLumina).reduce((acc, p) => acc + p.price, 0) / (hotel.platformPrices.filter(p => !p.isLumina).length || 1)
    );
  }, [hotel]);

  const priceSaved = externalAverage - hotel.pricePerNight;

  // Similar Hotels computation
  const similarHotels = useMemo(() => {
    return hotels
      .filter(h => h.id !== hotel.id && (h.country === hotel.country || Math.abs(h.pricePerNight - hotel.pricePerNight) <= 400))
      .slice(0, 2);
  }, [hotels, hotel]);

  const handleBookingTrigger = () => {
    startBookingFlow(hotel, activeRoom, checkInVal, checkOutVal, guestsVal);
    navigate('/booking');
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 md:px-12">
      
      {/* Visual background blurred aurora */}
      <div className="absolute top-[25%] left-[20%] w-96 h-96 rounded-full bg-gold-200/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[35%] right-[10%] w-[450px] h-[450px] rounded-full bg-indigo-50/50 blur-[140px] pointer-events-none animate-pulse duration-10000" />

      {/* Floating Action Header: Back and Favorite */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-10 relative z-20">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 px-4.5 py-2.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 rounded-full text-xs font-bold shadow-sm transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        <div className="flex gap-3">
          <button 
            onClick={() => toggleWishlist(hotel.id)}
            className="flex items-center gap-1.5 px-5 py-2.5 border border-slate-205 bg-white hover:bg-slate-50 hover:border-gold-300 text-slate-600 hover:text-slate-900 rounded-full text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <Heart className={`w-3.5 h-3.5 transition-all ${isFavorite ? 'fill-red-500 text-red-500 scale-105' : 'text-slate-400'}`} />
            {isFavorite ? 'Saved in Ledger' : 'Secure in Wishlist'}
          </button>
        </div>
      </div>

      {/* Primary Detail Split Layout Workspace */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10 text-left">
        
        {/* LEFT COLUMN: GORGEOUS MEDIA IMAGES & ARCHITECTURAL DESCRIPTION (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Main Landscape Lightbox trigger */}
          <div className="relative rounded-3xl overflow-hidden group border border-white h-[340px] sm:h-[450px] cursor-pointer shadow-md" onClick={() => setShowLightbox(true)}>
            <img 
              src={hotel.images[activeImgIndex]} 
              alt={hotel.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-1000 ease-out"
            />
            {/* Overlay dark shading */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-900/10 pointer-events-none" />

            {/* Left/Right inline buttons */}
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 border border-slate-200 text-slate-800 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition duration-300 shadow-md"
            >
              <ChevronLeft className="w-4 h-4 font-bold" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 border border-slate-200 text-slate-800 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition duration-300 shadow-md"
            >
              <ChevronRight className="w-4 h-4 font-bold" />
            </button>

            {/* Floating click prompt overlay */}
            <span className="absolute bottom-5 right-5 px-3 py-1.5 rounded-lg border border-slate-200/50 bg-white/95 text-[9px] font-mono tracking-widest font-bold text-slate-700 shadow-md uppercase">
              Immersive Gallery ({activeImgIndex + 1}/{hotel.images.length})
            </span>
          </div>

          {/* Thumbnail Sub-grid */}
          <div className="flex gap-4">
            {hotel.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIndex(idx)}
                className={`flex-1 h-20 md:h-24 rounded-2xl overflow-hidden border cursor-pointer relative group transition duration-300 shadow-sm ${activeImgIndex === idx ? 'border-gold-500 scale-95 shadow-md' : 'border-slate-200 hover:border-gold-300'}`}
              >
                <img src={img} alt="preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-transparent transition duration-300" />
              </button>
            ))}
          </div>

          {/* Hotel core headings */}
          <div className="mt-4 text-left">
            <span className="font-mono text-xs text-gold-600 font-bold uppercase tracking-[0.22em]">{hotel.type} SANCTUARY</span>
            <h1 className="font-serif text-3.5xl sm:text-5.5xl font-light text-slate-950 mt-1.5 leading-tight tracking-tight">{hotel.name}</h1>
            
            {/* Real-world precise geo location indicator with pin vector */}
            <div className="flex items-center gap-2 mt-3 text-slate-600 font-sans text-xs sm:text-sm font-medium">
              <Compass className="w-4 h-4 text-gold-600 shrink-0" />
              <span>{hotel.location}, {hotel.country}</span>
            </div>

            <p className="font-sans text-slate-600 text-base sm:text-lg border-l-2 border-gold-300 pl-3.5 mt-4 font-light leading-relaxed">{hotel.tagline}</p>

            {/* Verification highlights card */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 border-y border-slate-200/60 py-5.5">
              <div className="text-left">
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase mb-1">Safety Index</span>
                <span className="text-slate-900 text-sm font-bold tracking-wide font-mono flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                  {hotel.safetyScore}% Confirmed Safe
                </span>
              </div>
              <div className="hidden sm:block w-[1px] bg-slate-200" />
              <div className="text-left">
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase mb-1">Eco Preservation</span>
                <span className="text-slate-900 text-sm font-bold tracking-wide font-mono flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  {hotel.sustainabilityScore}% Carbon offset
                </span>
              </div>
              <div className="hidden sm:block w-[1px] bg-slate-200" />
              <div className="text-left">
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase mb-1">Honest Score</span>
                <span className="text-slate-900 text-sm font-bold tracking-wide font-mono flex items-center gap-1.5">
                  ★ {hotel.honestStayScore}/100 Transparency
                </span>
              </div>
            </div>

            {/* General descriptions */}
            <div className="mt-8">
              <h3 className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-3">Master Architecture & Legacy</h3>
              <p className="text-slate-600 font-sans font-light text-base leading-relaxed">
                {hotel.description}
              </p>
            </div>

            {/* In-Suite Elite Amenities Grid */}
            <div className="mt-10">
              <h3 className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-5">Elite Privilege Offerings Available</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {hotel.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-white border border-slate-200/80 rounded-2xl shadow-sm">
                    <CheckCircle className="w-4 h-4 text-gold-550 shrink-0" />
                    <span className="text-slate-700 text-xs font-semibold font-sans">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room choices Selection Container */}
            <div className="mt-12">
              <h3 className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-4">Select Chamber / Suite</h3>
              <div className="flex flex-col gap-4">
                {hotel.rooms.map((room) => {
                  const isSelected = activeRoom.id === room.id;
                  return (
                    <div 
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`p-4.5 rounded-3xl border transition flex flex-col sm:flex-row gap-5 items-center justify-between cursor-pointer text-left ${isSelected ? 'border-gold-500 bg-gold-50/40 shadow-sm shadow-gold-100/50' : 'border-slate-250 bg-white/70 shadow-sm hover:border-gold-300'}`}
                    >
                      <img src={room.images[0]} alt={room.name} className="w-full sm:w-36 h-24 object-cover rounded-xl shrink-0 shadow-sm" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="text-slate-900 text-sm font-bold truncate font-sans">{room.name}</h4>
                          <span className="text-[9px] font-mono font-bold text-slate-500 bg-white border border-slate-200 py-0.5 px-2 rounded-md">{room.size}</span>
                        </div>
                        <p className="text-slate-500 text-xs font-light font-sans line-clamp-2 mt-1 leading-relaxed">{room.description}</p>
                        
                        <div className="flex gap-3 mt-2 text-[10px] font-mono font-bold text-slate-400">
                          <span>Bed: {room.bedType}</span>
                          <span>•</span>
                          <span>Max guests: {room.maxGuests}</span>
                        </div>
                      </div>
                      <div className="text-right sm:border-l sm:border-slate-200 sm:pl-5 shrink-0 flex flex-col items-center sm:items-end w-full sm:w-auto">
                        <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Privilege Rate</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-lg font-mono font-bold text-slate-900">${room.pricePerNight}</span>
                          <span className="text-[10px] text-slate-400 font-mono">/nt</span>
                        </div>
                        <span className={`text-[9px] font-mono font-bold uppercase mt-2 px-3 py-1 rounded-full shadow-sm ${isSelected ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white' : 'bg-slate-50 text-slate-600 border border-slate-200'}`}>
                          {isSelected ? 'Selected' : 'Select'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Travel Attractions Nearby & Transit mapping (Apple/Stripe bento layout) */}
            <div className="mt-14 select-none">
              <h3 className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-5">Surrounding Sanctuaries & Escorts</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Nearby Hot Spots */}
                <div className="glass-panel p-5 rounded-3xl border-slate-200/80 shadow-md bg-white/70">
                  <span className="text-[9px] font-mono text-gold-600 font-bold tracking-wider block mb-3">HOTSPOT PROXIMITY INDEX</span>
                  <div className="flex flex-col gap-3">
                    {hotel.nearbyAttractions.map((att, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
                        <div className="text-left font-sans text-xs">
                          <span className="text-[9px] font-mono font-bold text-slate-405 uppercase block leading-none mb-1">{att.type}</span>
                          <span className="text-slate-705 font-semibold">{att.name}</span>
                        </div>
                        <div className="text-right flex items-center gap-2 font-mono">
                          <span className="text-xs text-slate-900 font-bold">{att.distance}</span>
                          <span className="text-[10px] text-gold-650 font-bold">★ {att.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transit options */}
                <div className="glass-panel p-5 rounded-3xl border-slate-200/80 shadow-md bg-white/70">
                  <span className="text-[9px] font-mono text-gold-600 font-bold tracking-wider block mb-3">TRANSIT & COURIER SERVICES</span>
                  <div className="flex flex-col gap-3">
                    {hotel.transit.map((trans, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
                        <div className="text-left font-sans text-xs flex items-center gap-2.5">
                          <div className="p-1 rounded-md bg-gold-50 border border-gold-200">
                            <Car className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                          </div>
                          <div>
                            <span className="text-[9px] font-mono font-bold text-slate-405 uppercase block leading-none mb-0.5">{trans.type} carriage</span>
                            <span className="text-slate-705 font-semibold">{trans.name}</span>
                          </div>
                        </div>
                        <div className="text-right font-mono text-xs">
                          <span className="text-[9px] text-slate-400 block leading-none mb-1">{trans.time} trip</span>
                          <span className="text-emerald-700 font-bold">{trans.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Beautiful Reviews Area with synthesized AI Summary analysis (Requested) */}
            <div className="mt-14 border-t border-slate-200/60 pt-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-2">
                <h3 className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase">Sovereign Traveler Logs & Consensus</h3>
                <span className="text-xs text-gold-700 font-mono font-bold">Based on {hotel.reviewsCount} verified stays</span>
              </div>

              {/* Synthesized AI review summary - Beautiful Lavender Purple Gradient box */}
              <div className="bg-gradient-to-tr from-purple-50/90 via-gold-50/40 to-indigo-50/60 border border-purple-200/70 p-6 rounded-3xl mb-8 relative shadow-sm">
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-purple-100 border border-purple-200 rounded-full text-purple-700 font-mono text-[9px] font-bold">
                  <Sparkles className="w-3 h-3 text-purple-500" /> DEEPMIND AI HARVEST
                </div>
                <h4 className="text-xs font-mono font-bold text-purple-705 uppercase tracking-wider mb-2.5 text-left">Consensus AI Summary</h4>
                <p className="text-slate-700 font-sans text-xs md:text-sm leading-relaxed font-light mt-1 text-left">
                  &ldquo;{hotel.aiSummary}&rdquo;
                </p>
              </div>

              {/* Customer logs */}
              <div className="flex flex-col gap-4">
                {hotel.reviews.map((rev) => (
                  <div key={rev.id} className="p-4.5 rounded-3xl bg-white border border-slate-200/70 text-left shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <img src={rev.avatar} alt={rev.author} className="w-8.5 h-8.5 rounded-full object-cover shadow-sm" referrerPolicy="no-referrer" />
                        <div>
                          <h5 className="text-slate-900 text-xs font-bold font-sans">{rev.author}</h5>
                          <span className="text-[9px] font-mono text-slate-405 font-semibold">{rev.date}</span>
                        </div>
                      </div>
                      <div className="flex flex-col md:flex-row md:items-center gap-1.5 align-right">
                        <span className="text-[9px] font-mono font-bold uppercase bg-gold-50 border border-gold-200 py-0.5 px-2.5 rounded-full text-gold-700">{rev.category} stay log</span>
                        <div className="flex text-gold-500 self-end md:self-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < Math.floor(rev.rating) ? 'fill-gold-500 text-gold-500' : 'text-slate-250'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-600 font-sans text-xs leading-relaxed font-light">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: FLOATING STICKY RESERVATION CARD (5 Cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 select-none">
          
          <div className="glass-panel p-6 rounded-3xl border-white/90 relative shadow-2xl bg-white/70">
            
            {/* Top gold glowing bar */}
            <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent blur-[1px]" />

            {/* Sanctuary Pricing summary */}
            <div className="flex justify-between items-end mb-6 text-left border-b border-slate-100 pb-5">
              <div>
                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block mb-1">SOVEREIGN PRIVILEGE RATE</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2.5xl font-bold font-mono text-slate-950">${activeRoom.pricePerNight}</span>
                  <span className="text-xs text-slate-400 font-mono">/ night</span>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1 bg-white border border-slate-255 p-1.5 px-2.5 rounded-xl font-mono text-xs text-slate-700 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500 shrink-0" />
                  <span className="font-bold text-slate-900">{hotel.rating}</span>
                </div>
              </div>
            </div>

            {/* Active filters selection dates display panel */}
            <div className="flex flex-col gap-4 text-left p-4.5 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6 shadow-neutral-100">
              
              {/* Date intervals */}
              <div className="grid grid-cols-2 gap-4 pb-3.5 border-b border-slate-200">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase mb-1">Check In</span>
                  <span className="text-slate-800 text-xs font-mono font-bold leading-none">{checkInVal}</span>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase mb-1">Check Out</span>
                  <span className="text-slate-800 text-xs font-mono font-bold leading-none">{checkOutVal}</span>
                </div>
              </div>

              {/* Guests Count */}
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase mb-0.5">Sovereign Guests</span>
                  <span className="text-slate-850 text-xs font-sans font-bold">{guestsVal} Traveler{guestsVal > 1 ? 's' : ''}</span>
                </div>
                
                {/* Short action linking click guides */}
                <button 
                  onClick={() => navigate('/')} 
                  className="text-[10px] font-mono text-gold-600 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  Modify limits
                </button>
              </div>
            </div>

            {/* Cost computation details invoice panel */}
            <div className="flex flex-col gap-2 mb-6 text-left">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block mb-1.5">RESERVATION ESTIMATE CODES</span>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Room Suite ({activeRoom.name})</span>
                <span className="font-mono text-slate-900 font-semibold">${activeRoom.pricePerNight} x {daysSelected}nts</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Lumina Sovereign Member Privilege</span>
                <span className="font-mono text-emerald-700 font-bold">- Club Match</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>24/7 Butler & Aircraft Courier concierge</span>
                <span className="font-mono text-emerald-700 font-bold">Complimentary</span>
              </div>
              <div className="h-[1px] bg-slate-200 border-none my-2" />
              <div className="flex justify-between text-sm text-slate-900 font-bold">
                <span>Total Sovereign Escort Cost</span>
                <span className="font-mono text-gold-700 text-xl font-bold">${reservationCost}</span>
              </div>
            </div>

            {/* Price Comparison / Best Deal Highlights */}
            {hotel.platformPrices && hotel.platformPrices.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl bg-gold-500/5 border border-gold-300 text-left">
                <span className="text-[9px] font-mono text-gold-700 font-bold uppercase tracking-widest block mb-2.5">
                  ✦ Sovereign Price Match Comparison
                </span>
                
                <div className="flex flex-col gap-2 text-xs">
                  {hotel.platformPrices.map((p, idx) => {
                    const priceMultiplier = activeRoom.pricePerNight / hotel.pricePerNight;
                    const estimatedPlatformPrice = Math.round(p.price * priceMultiplier);
                    return (
                      <div 
                        key={idx} 
                        className={`flex justify-between items-center px-2.5 py-1.5 rounded-lg ${
                          p.isLumina 
                            ? 'bg-gradient-to-r from-gold-50 to-gold-100 border border-gold-200 shadow-xs' 
                            : 'bg-white/40 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          {p.isLumina ? (
                            <Sparkles className="w-3.5 h-3.5 text-gold-600 animate-pulse shrink-0" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                          )}
                          <span className={`font-sans ${p.isLumina ? 'font-bold text-slate-900' : 'text-slate-500'}`}>
                            {p.platform}
                          </span>
                          {p.isLumina && (
                            <span className="text-[8px] font-mono font-bold uppercase bg-gold-500 text-white px-1.5 py-0.5 rounded shadow-sm scale-90">
                              Best Rate
                            </span>
                          )}
                        </div>
                        <span className={`font-mono ${p.isLumina ? 'font-bold text-gold-700' : 'text-slate-400 line-through'}`}>
                          ${estimatedPlatformPrice}
                        </span>
                      </div>
                    );
                  })}
                </div>
                
                {priceSaved > 0 && (
                  <p className="text-[10px] text-emerald-800 font-bold font-sans mt-3 px-1">
                    ✓ Verified Deal: Save ${Math.round(priceSaved * (activeRoom.pricePerNight / hotel.pricePerNight))} per night Booking Direct with Lumina Stay!
                  </p>
                )}
              </div>
            )}

            {/* Booking action button */}
            <button
              onClick={handleBookingTrigger}
              className="w-full py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold tracking-wider font-sans text-xs uppercase hover:brightness-105 hover:shadow-lg hover:shadow-gold-500/20 transition-all cursor-pointer active:scale-98"
            >
              Secure This Sanctuary Now
            </button>

            {/* High confidence trust metrics warnings */}
            <p className="text-[10px] font-mono text-slate-405 font-semibold mt-4 leading-normal">
              ✦ Fast secure reservation. Cancel completely free up to 48hr before flight landing. Private aircraft taxiing is complimentary.
            </p>

          </div>

          {/* Similar & Affordable Hotels Suggestions (Requested) */}
          <div className="mt-8 text-left">
            <h4 className="text-[10px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-4">Companion Sanctuaries Nearby</h4>
            <div className="flex flex-col gap-3">
              {similarHotels.map((sim) => (
                <div 
                  key={sim.id}
                  onClick={() => {
                    navigate(`/hotel/${sim.id}`);
                    setActiveImgIndex(0);
                  }}
                  className="p-3 bg-white border border-slate-200 hover:border-gold-300 shadow-sm rounded-2xl flex gap-3 transition cursor-pointer"
                >
                  <img src={sim.images[0]} alt={sim.name} className="w-14 h-14 object-cover rounded-xl shadow-sm shrink-0" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[8px] font-mono text-gold-600 font-bold uppercase tracking-widest">{sim.type}</span>
                    <h5 className="text-slate-950 text-xs font-bold leading-tight truncate mt-0.5">{sim.name}</h5>
                    <div className="flex justify-between items-center mt-1 text-[10px] text-slate-500">
                      <span>{sim.location}</span>
                      <span className="font-mono font-bold text-slate-900">${sim.pricePerNight}/nt</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* FULL SCREEN LIGHTBOX SCREEN TRANSITIONS (Requested) */}
      <AnimatePresence>
        {showLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col justify-center items-center p-6 backdrop-blur-md"
            onClick={() => setShowLightbox(false)}
          >
            {/* Close trigger */}
            <button 
              onClick={() => setShowLightbox(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-slate-900/60 border border-slate-700 text-slate-300 hover:text-white transition duration-300"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Focus active layout view */}
            <div className="relative max-w-5xl max-h-[75vh] flex justify-center items-center" onClick={(e) => e.stopPropagation()}>
              <img 
                src={hotel.images[activeImgIndex]} 
                alt={hotel.name} 
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[75vh] object-contain rounded-2xl border border-slate-800"
              />

              {/* Trans navigation controls */}
              <button 
                onClick={prevImage}
                className="absolute left-4 p-3 rounded-full bg-slate-900/80 border border-slate-750 text-white hover:bg-gold-500 hover:text-white transition duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 p-3 rounded-full bg-slate-900/80 border border-slate-750 text-white hover:bg-gold-500 hover:text-white transition duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Indicators */}
            <div className="mt-6 flex gap-2 overflow-x-auto justify-center max-w-xl">
              {hotel.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImgIndex(idx);
                  }}
                  className={`w-14 h-10 rounded-lg overflow-hidden border cursor-pointer shrink-0 transition ${activeImgIndex === idx ? 'border-gold-500 scale-102' : 'border-slate-850 opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="nav preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            <div className="mt-4 text-center">
              <h4 className="text-white text-sm font-sans font-medium">{hotel.name}</h4>
              <p className="text-slate-400 text-xs font-mono mt-1">{hotel.location} • Image {activeImgIndex + 1} of {hotel.images.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
