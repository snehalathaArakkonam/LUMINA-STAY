import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { LUXURY_HOTELS } from '../data';
import { 
  Compass, Heart, Calendar, Settings, Trash2, 
  MapPin, Clock, Sparkles, CheckCircle2, Ticket, ShieldX, 
  Plus, CalendarDays, Crown, Shield, Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [urlParams] = useSearchParams();
  const initialTab = urlParams.get('tab') || 'bookings';

  const { 
    bookings, 
    wishlist, 
    tripPlans, 
    cancelBooking, 
    toggleWishlist, 
    addTripPlan, 
    deleteTripPlan,
    user,
    logoutUser
  } = useLuminaStore();

  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // New Itinerary Form States
  const [showItineraryCreator, setShowItineraryCreator] = useState(false);
  const [itineraryHotelId, setItineraryHotelId] = useState('h1');
  const [itineraryDays, setItineraryDays] = useState(3);
  const [itineraryDate, setItineraryDate] = useState('');
  const [itineraryNotes, setItineraryNotes] = useState('');

  // Find wishlist hotels
  const wishlistHotels = useMemo(() => {
    return LUXURY_HOTELS.filter(h => wishlist.some(item => item.hotelId === h.id));
  }, [wishlist]);

  // Handle auto planner AI generators
  const handleGenerateSmartItinerary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itineraryDate) {
      alert('Please select a starting travel date');
      return;
    }

    const matchedHotel = LUXURY_HOTELS.find(h => h.id === itineraryHotelId);
    if (!matchedHotel) return;

    // Smart logic: Auto generate customized gorgeous daily events based on hotel nearby attractions & amenities!
    const dailyActivities: { [day: number]: any[] } = {};
    const attractions = matchedHotel.nearbyAttractions;

    for (let day = 1; day <= itineraryDays; day++) {
      const daySchedule = [];
      if (day === 1) {
        daySchedule.push(
          { time: "14:30", activity: "VIP Concierge Welcome Check-In Protocol", location: matchedHotel.name, notes: "Complimentary customized drinks served inside bedroom" },
          { time: "17:30", activity: `Strolling exploration of ${attractions[0]?.name || 'Scenic surrounds'}`, location: attractions[0]?.name || 'Local scenic sights' },
          { time: "20:00", activity: "High-End Curated Dining Service", location: matchedHotel.amenities[2] || 'Sky Lounge Dining' }
        );
      } else if (day === itineraryDays) {
        daySchedule.push(
          { time: "09:00", activity: "Restorative Thermal Hot-Spring Soak", location: matchedHotel.amenities[4] || 'Wellness Spa Center' },
          { time: "12:00", activity: "VIP Late Checkout & Chauffeur Airport Departure Lift", location: matchedHotel.name, notes: "Complimentary flight priority bypass" }
        );
      } else {
        daySchedule.push(
          { time: "09:30", activity: "Deep Meditation Forest Bathing Yoga Class", location: matchedHotel.name },
          { time: "13:30", activity: `Helicopter catamaran expedition of ${attractions[1]?.name || 'Local Reserves'}`, location: attractions[1]?.name || 'Local reserves' },
          { time: "19:30", activity: "Astronomy Star Navigation stargazing wine tasting", location: matchedHotel.name }
        );
      }
      dailyActivities[day] = daySchedule;
    }

    addTripPlan({
      hotelId: matchedHotel.id,
      hotelName: matchedHotel.name,
      location: matchedHotel.location,
      durationDays: itineraryDays,
      startDate: itineraryDate,
      notes: itineraryNotes || "Self-preservation mindfulness retreat planned effortlessly inside Lumina Stay ledger.",
      itinerary: dailyActivities
    });

    setShowItineraryCreator(false);
    // Reset form states
    setItineraryNotes('');
    setItineraryDate('');
  };

  const dashboardTabs = [
    { id: 'bookings', label: 'My Sanctum Ledger', icon: Calendar },
    { id: 'wishlist', label: 'My Sovereign Wishlist', icon: Heart },
    { id: 'itineraries', label: 'My Smart Itineraries', icon: Compass },
    { id: 'profile', label: 'Sovereign Configuration', icon: Settings }
  ];

  if (!user) {
    return (
      <div className="relative min-h-screen pt-36 pb-24 px-6 flex items-center justify-center overflow-hidden bg-slate-50">
        {/* Soft background ambient glow */}
        <div className="absolute top-[20%] right-[10%] w-96 h-96 rounded-full bg-gold-200/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[25%] left-[15%] w-80 h-80 rounded-full bg-indigo-100/20 blur-[110px] pointer-events-none" />
        
        <div className="max-w-md w-full relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-9 sm:p-11 rounded-[2.5rem] bg-white/70 border-white shadow-2xl backdrop-blur-3xl"
          >
            <div className="w-16 h-16 rounded-full border border-gold-300 bg-gold-50 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-7 h-7 text-gold-600 animate-pulse" />
            </div>
            <span className="text-[9px] font-mono text-gold-600 tracking-[0.25em] font-bold uppercase block mb-2">
              Privileged Workspace Locked
            </span>
            <h2 className="font-serif text-3.5xl font-light text-slate-950 tracking-tight leading-tight">
              Sovereign <span className="premium-gradient-text italic font-bold">Ledger Seal</span>
            </h2>
            <p className="text-slate-550 text-xs font-sans mt-3 font-light leading-relaxed">
              Your biometric guest coordinate token is currently sealed. To access customized flight charts, current suite reservations, and active trip logs, please engage your private security keys.
            </p>

            <button
              onClick={() => navigate('/auth')}
              className="w-full mt-8.5 py-4 rounded-full bg-gradient-to-r from-slate-900 to-slate-950 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all duration-400 shadow-md hover:shadow-xl hover:from-gold-600 hover:to-gold-500 active:scale-98 cursor-pointer flex items-center justify-center gap-2.5"
            >
              <Fingerprint className="w-4 h-4 text-gold-400" />
              Authorize Biometric Ingress
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 md:px-12">
      
      {/* Background Ambience Orbs */}
      <div className="absolute top-[20%] right-[10%] w-96 h-96 rounded-full bg-gold-200/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[25%] left-[15%] w-80 h-80 rounded-full bg-indigo-100/30 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* User VIP Profile Crest Section */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-white bg-white/70 shadow-lg mb-10 flex flex-col md:flex-row gap-6 justify-between items-center text-left">
          <div className="flex items-center gap-5">
            {/* Visual Elite Diamond Crown Seal styling */}
            <div className="relative w-16 h-16 rounded-full border border-gold-300 bg-gradient-to-tr from-gold-500 to-gold-650 flex items-center justify-center font-serif text-white text-2xl font-bold shadow-md">
              <Crown className="w-8 h-8 text-white animate-pulse" />
              <div className="absolute -bottom-1 bg-gold-500 text-white text-[8px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase scale-90 shadow-sm border border-white/50">
                VIP LEVEL 3
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl sm:text-2xl font-serif text-slate-950 font-light leading-none">Welcome Sovereign, <span className="premium-gradient-text italic font-bold">{user.name}</span></h1>
                <span className="text-[10px] font-mono bg-gold-50 border border-gold-200 text-gold-700 py-1 px-3 rounded-full uppercase font-bold tracking-wider shadow-sm">{user.tier}</span>
              </div>
              <p className="text-slate-500 text-xs font-sans mt-2 font-medium">Sovereign Traveler Club Code: <b>#{user.clubCode}</b> • Active Concierge coverage: <b>24/7 Priority Butler Assigned</b></p>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/search')}
              className="px-6 py-2.5 rounded-full bg-white border border-slate-200 text-slate-705 hover:bg-slate-50 text-xs font-bold uppercase transition duration-300 shadow-sm cursor-pointer"
            >
              Reveal New Sanctuaries
            </button>
          </div>
        </div>

        {/* Categories Tab selector bar */}
        <div className="flex overflow-x-auto gap-2 border-b border-slate-200 pb-4 mb-10 select-none">
          {dashboardTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-mono tracking-wider border cursor-pointer transition duration-300 whitespace-nowrap ${
                  isActive 
                    ? 'bg-gold-500/10 text-gold-700 border-gold-400/50 shadow-sm shadow-gold-50 font-bold' 
                    : 'bg-white/60 text-slate-500 border-slate-200 hover:text-slate-800 hover:border-gold-300 shadow-sm'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-gold-600' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* WORKSPACE DETAILED CONTENT DRAWERS */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* TABS 1: MY SANCTUM LEDGER (Active and Cancelled Bookings) */}
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-col gap-6"
              >
                {bookings.length > 0 ? (
                  bookings.map((booking) => {
                    const isUpcoming = booking.status === 'upcoming';
                    const isCancelled = booking.status === 'cancelled';
                    
                    // Simple simulated dynamic countdown calculation
                    const dateDiff = new Date(booking.checkIn).getTime() - new Date().getTime();
                    const daysRemaining = Math.max(0, Math.ceil(dateDiff / (1000 * 60 * 60 * 24)));

                    return (
                      <div 
                        key={booking.id}
                        className={`p-5 rounded-3xl border text-left flex flex-col md:flex-row gap-6 group justify-between items-start transition duration-300 ${
                          isCancelled 
                            ? 'bg-white/35 border-slate-200/50 opacity-60 text-slate-400' 
                            : 'glass-panel bg-white/70 border-white shadow-lg shadow-slate-100/40 hover:border-gold-300/60'
                        }`}
                      >
                        <img 
                          src={booking.hotelImage} 
                          alt={booking.hotelName} 
                          className="w-full md:w-44 h-28 object-cover rounded-2xl group-hover:scale-102 transition duration-500 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex gap-2 items-center mb-2 flex-wrap">
                            <span className={`text-[9px] font-mono tracking-wider font-bold py-0.5 px-2.5 rounded-full uppercase ${
                              isUpcoming 
                                ? 'bg-indigo-50 border border-indigo-205 text-indigo-700' 
                                : isCancelled 
                                  ? 'bg-red-50 border border-red-200 text-red-700' 
                                  : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                            }`}>
                              {booking.status} stay ledger
                            </span>

                            {isUpcoming && daysRemaining > 0 && (
                              <span className="flex items-center gap-1 text-[9px] font-mono text-gold-700 bg-gold-450/15 border border-gold-300 py-0.5 px-2.5 rounded-full font-bold shadow-xs">
                                <Clock className="w-3.5 h-3.5 animate-pulse" /> {daysRemaining} days remaining til check-in
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-lg text-slate-950 font-bold leading-normal">{booking.hotelName}</h3>
                          <span className="text-slate-500 text-xs font-mono flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3 text-gold-600" /> {booking.location} • <b>{booking.roomName}</b></span>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-xs font-sans text-slate-500 border-t border-slate-150 pt-4">
                            <div>
                              <span className="text-[8px] font-mono text-slate-400 uppercase block mb-0.5 font-bold">Check In Air boarding</span>
                              <span className="text-slate-800 font-semibold font-mono">{booking.checkIn}</span>
                            </div>
                            <div>
                              <span className="text-[8px] font-mono text-slate-400 uppercase block mb-0.5 font-bold">Check Out Carriage</span>
                              <span className="text-slate-800 font-semibold font-mono">{booking.checkOut}</span>
                            </div>
                            <div>
                              <span className="text-[8px] font-mono text-slate-400 uppercase block mb-0.5 font-bold">Travelers Escorted</span>
                              <span className="text-slate-800 font-bold">{booking.guests} Sovereign{booking.guests > 1 ? 's' : ''}</span>
                            </div>
                            <div>
                              <span className="text-[8px] font-mono text-slate-400 uppercase block mb-0.5 font-bold">Sovereign Booking Tariff</span>
                              <span className="text-slate-950 font-bold text-sm font-mono">${booking.totalPrice}</span>
                            </div>
                          </div>

                          {booking.addOns.length > 0 && (
                            <div className="mt-3 text-[10px] font-mono text-gold-700 flex flex-wrap gap-1.5 pt-2">
                              {booking.addOns.map((add, i) => (
                                <span key={i} className="bg-white border border-gold-200 py-0.5 px-2 rounded-md font-bold">• Secured Add-On: {add}</span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex md:flex-col justify-end w-full md:w-auto gap-3 shrink-0 self-center md:border-l md:border-slate-150 md:pl-6 pt-4 md:pt-0">
                          {isUpcoming && (
                            <>
                              <button
                                onClick={() => {
                                  alert(`Booking verification ticket: #${booking.id}. Please use standard printing commands on voucher passes.`);
                                }}
                                className="flex-1 md:flex-none py-2 px-5 rounded-full border border-gold-400 hover:bg-gold-500 hover:text-white text-gold-700 text-xs font-bold uppercase font-sans transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer bg-white"
                              >
                                <Ticket className="w-3.5 h-3.5" /> Voucher Ticket
                              </button>
                              <button
                                onClick={() => cancelBooking(booking.id)}
                                className="flex-1 md:flex-none py-2 px-5 rounded-full border border-red-200 hover:border-red-500 bg-red-50/50 hover:bg-red-500 hover:text-white text-xs text-red-700 font-bold uppercase font-sans transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                              >
                                <ShieldX className="w-3.5 h-3.5 shrink-0" /> Cancel Reservation
                              </button>
                            </>
                          )}

                          {isCancelled && (
                            <div className="text-slate-405 font-mono text-xs py-2 px-4 border border-slate-200/60 bg-slate-50 rounded-full uppercase flex items-center gap-2 font-bold select-none">
                              <ShieldX className="w-4 h-4 text-red-500" /> Reservation Cancelled
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="glass-panel bg-white/70 border-white shadow-lg rounded-3xl p-16 text-center shadow-slate-100">
                    <Clock className="w-10 h-10 text-slate-300 mx-auto mb-4 animate-pulse" />
                    <h3 className="text-lg font-serif text-slate-800 font-light">Your Luxury Ledger is Still Empty</h3>
                    <p className="text-slate-500 text-xs font-sans mt-2 max-w-sm mx-auto font-light leading-relaxed">
                      You have no recently planned active stays. Explore our highly selective list of sanctuaries to initiate reservation securement processes.
                    </p>
                    <button 
                      onClick={() => navigate('/search')}
                      className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold tracking-wider font-sans text-xs uppercase"
                    >
                      Search Sanctuaries List
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 2: MY SOVEREIGN WISHLIST */}
            {activeTab === 'wishlist' && (
              <motion.div
                key="wishlist-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {wishlistHotels.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                    {wishlistHotels.map((h) => (
                      <div 
                        key={h.id}
                        className="rounded-3xl overflow-hidden glass-panel border-white bg-white/75 hover:border-gold-300 p-3 group relative cursor-pointer flex flex-col justify-between shadow-md transition-all duration-300"
                        onClick={() => navigate(`/hotel/${h.id}`)}
                      >
                        <div className="relative h-44 rounded-2xl overflow-hidden mb-3 shadow-xs">
                          <img src={h.images[0]} alt={h.name} className="w-full h-full object-cover group-hover:scale-103 transition duration-700" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                          
                          {/* Close/Remove Wishlist */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(h.id);
                            }}
                            className="absolute top-3 right-3 p-2.5 rounded-full bg-white/95 hover:bg-red-500 border border-slate-200 hover:border-transparent text-slate-400 hover:text-white transition duration-200 shadow-sm"
                            title="Remove from Ledger"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="px-2">
                          <span className="text-[8px] font-mono text-gold-600 uppercase tracking-widest block font-bold mb-0.5">{h.type}</span>
                          <h4 className="text-slate-950 font-serif text-sm font-bold truncate leading-snug">{h.name}</h4>
                          <span className="text-slate-500 text-[10px] font-mono block mt-0.5 truncate">{h.location}</span>
                          
                          <div className="flex justify-between items-baseline pt-4 border-t border-slate-100 mt-4">
                            <span className="text-xs text-slate-500 font-mono">Rate from: <b className="text-slate-950 font-sans font-bold text-sm">${h.pricePerNight}</b></span>
                            <span className="text-[10px] text-gold-600 font-mono uppercase font-bold group-hover:underline flex items-center gap-0.5">Explore ➜</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="glass-panel bg-white/70 border-white shadow-lg rounded-3xl p-16 text-center shadow-slate-100/50">
                    <Heart className="w-10 h-10 text-slate-300 mx-auto mb-4 animate-pulse" />
                    <h3 className="text-lg font-serif text-slate-800 font-light">Your Wishlist Ledger is Clear</h3>
                    <p className="text-slate-500 text-xs font-sans mt-2 max-w-sm mx-auto font-light leading-relaxed">
                      Wander across our highly curated, silent sanctuaries, and tap on the subtle gold hearts to organize your prospective retreats.
                    </p>
                    <button 
                      onClick={() => navigate('/search')}
                      className="mt-6 px-6 py-2.5 rounded-full border border-gold-400 hover:bg-gold-500 hover:text-white text-gold-700 font-bold transition font-sans text-xs uppercase shadow-sm bg-white"
                    >
                      Begin Curation Scouting
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 3: SMART TRIP PLANNER ITINERARIES (Fully Functional, Generates Daily Events) */}
            {activeTab === 'itineraries' && (
              <motion.div
                key="itineraries-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex flex-col gap-8"
              >
                
                {/* Header Actions */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50 border border-slate-200/80 p-5 rounded-2xl shadow-sm text-left">
                  <div className="text-left font-sans">
                    <h3 className="text-slate-950 text-base font-bold">Luxury DeepMind AI Itinerary Builder</h3>
                    <p className="text-slate-500 text-xs font-light leading-relaxed mt-1">Auto-generate fully dynamic customized daily logistics catalogs matching your selected retreat properties.</p>
                  </div>
                  <button
                    onClick={() => setShowItineraryCreator(!showItineraryCreator)}
                    className="px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold tracking-wider font-sans text-xs uppercase flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-md shadow-gold-100/45 shrink-0"
                  >
                    <Plus className="w-4 h-4 font-bold stroke-[3px]" /> Generate Smart Itinerary
                  </button>
                </div>

                {/* FORM POPUP: ITINERARY GENERATOR WIDGET */}
                <AnimatePresence>
                  {showItineraryCreator && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="glass-panel bg-white/95 border-gold-300 shadow-2xl p-6 rounded-3xl overflow-hidden relative text-left"
                    >
                      <h4 className="font-serif text-lg text-slate-900 mb-4 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-600 animate-spin" /> Auto Itinerary builder parameters
                      </h4>

                      <form onSubmit={handleGenerateSmartItinerary} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
                        <div>
                          <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold">Hotel Asset Base</label>
                          <select 
                            value={itineraryHotelId} 
                            onChange={(e) => setItineraryHotelId(e.target.value)}
                            className="w-full bg-white border border-slate-220 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-300 text-xs hover:border-gold-250 text-slate-800 font-mono font-medium shadow-inner"
                          >
                            {LUXURY_HOTELS.map(h => (
                              <option key={h.id} value={h.id} className="bg-white text-slate-800 font-mono">{h.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold">Travel Date Start</label>
                          <input 
                            type="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={itineraryDate}
                            onChange={(e) => setItineraryDate(e.target.value)}
                            className="w-full bg-white border border-slate-220 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-300 text-xs text-slate-800 font-mono font-medium shadow-inner [color-scheme:light]"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold">Duration Days (1-5)</label>
                          <input 
                            type="number"
                            min="1"
                            max="5"
                            value={itineraryDays}
                            onChange={(e) => setItineraryDays(parseInt(e.target.value))}
                            className="w-full bg-white border border-slate-220 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-300 text-xs text-slate-800 font-mono font-medium shadow-inner"
                          />
                        </div>

                        <div>
                          <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold">Specific Notes (Optional)</label>
                          <input 
                            type="text"
                            placeholder="e.g. Honeymoon quiet focus"
                            value={itineraryNotes}
                            onChange={(e) => setItineraryNotes(e.target.value)}
                            className="w-full bg-white border border-slate-220 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-300 text-xs text-slate-800 placeholder-slate-350 tracking-wide font-medium shadow-inner"
                          />
                        </div>

                        <div className="md:col-span-4 mt-3 flex justify-end gap-3 border-t border-slate-100 pt-4">
                          <button
                            type="button"
                            onClick={() => setShowItineraryCreator(false)}
                            className="px-5 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-505 text-xs font-bold uppercase transition cursor-pointer bg-white"
                          >
                            Dismiss
                          </button>
                          <button
                            type="submit"
                            className="px-6 py-2.5 rounded-full bg-purple-650 hover:bg-purple-700 text-white font-bold text-xs uppercase flex items-center gap-1 shadow-lg transition cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4 shrink-0" /> Synthesize Logistical Itinerary
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* TRIP PLANS ITERATION DISPLAY */}
                <div className="flex flex-col gap-8">
                  {tripPlans.length > 0 ? (
                    tripPlans.map((plan) => (
                      <div key={plan.id} className="p-6 rounded-3xl bg-white/80 border border-gold-300 shadow-md text-left relative overflow-hidden group">
                        
                        {/* Remove Plan */}
                        <button
                          onClick={() => deleteTripPlan(plan.id)}
                          className="absolute top-5 right-5 p-2.5 rounded-full bg-white border border-slate-200 hover:bg-red-50 text-slate-400 hover:text-red-650 transition shadow-sm cursor-pointer z-10"
                          title="Erase itinerary ledger"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex gap-2.5 items-center mb-2">
                          <span className="text-[9px] font-mono bg-purple-50 border border-purple-200 text-purple-800 py-0.5 px-2.5 rounded-full uppercase flex items-center gap-1 shadow-xs font-bold">
                            <Sparkles className="w-3 h-3 shrink-0 text-purple-650" /> AI-SYNTHESIZED RETREAT LEDGER
                          </span>
                        </div>

                        <h3 className="font-serif text-xl text-slate-950 mt-1">{plan.hotelName} Logistical Matrix</h3>
                        <p className="text-slate-500 text-xs font-sans mt-1.5 flex items-center gap-1 font-medium">
                          <MapPin className="w-3 h-3 text-gold-600" /> {plan.location} • Start date: <b>{plan.startDate} ({plan.durationDays} days)</b>
                        </p>
                        
                        <blockquote className="bg-slate-50 border-l-2 border-gold-550 p-3.5 italic text-slate-600 text-xs leading-relaxed my-4.5 rounded-r-xl shadow-inner font-light">
                          &ldquo;{plan.notes}&rdquo;
                        </blockquote>

                        {/* Itinerary Daily Calendar logs */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 border-t border-slate-100 pt-6">
                          {Object.keys(plan.itinerary).map((dayKey) => {
                            const dayId = parseInt(dayKey);
                            const scheds = plan.itinerary[dayId];
                            return (
                              <div key={dayId} className="bg-white/95 border border-slate-200/80 hover:border-gold-300 p-4.5 rounded-2xl flex flex-col gap-3.5 text-left shadow-sm transition-all">
                                <span className="text-[9px] font-mono tracking-widest text-gold-700 block border-b border-slate-100 pb-2 font-bold select-none uppercase">
                                  DAY 0{dayId} SEQUENTIALS
                                </span>
                                <div className="flex flex-col gap-3 flex-1 justify-start">
                                  {scheds.map((sh, idx) => (
                                    <div key={idx} className="flex gap-2.5 items-start">
                                      <span className="text-[9px] font-mono text-slate-500 shrink-0 font-bold whitespace-nowrap bg-slate-100 border border-slate-200/80 px-1.5 py-0.5 rounded mt-0.5">
                                        {sh.time}
                                      </span>
                                      <div className="flex flex-col justify-start leading-snug">
                                        <span className="text-xs text-slate-950 font-bold font-sans">{sh.activity}</span>
                                        <span className="text-[10px] text-slate-400 font-sans font-semibold mt-0.5">{sh.location}</span>
                                        {sh.notes && (
                                          <span className="text-[9px] text-purple-700 font-sans italic mt-1 font-bold leading-normal">{sh.notes}</span>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                      </div>
                    ))
                  ) : (
                    <div className="glass-panel bg-white/70 border-white shadow-lg rounded-3xl p-16 text-center shadow-slate-150/40">
                      <CalendarDays className="w-10 h-10 text-slate-300 mx-auto mb-4 animate-pulse" />
                      <h3 className="text-lg font-serif text-slate-800 font-light">No Active Itinerary Schedulers</h3>
                      <p className="text-slate-500 text-xs font-sans mt-2 max-w-sm mx-auto font-light leading-relaxed">
                        Generate seamless, custom logistics matrixes for your retreats by clicking the majestic &ldquo;Generate Smart Itinerary&rdquo; button.
                      </p>
                    </div>
                  )}
                </div>

              </motion.div>
            )}

            {/* TAB 4: SOVEREIGN CONFIGURATION PROFILE PAGE PANEL */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="max-w-2xl mx-auto text-left"
              >
                <div className="glass-panel p-6 sm:p-8 bg-white/70 border-white rounded-3xl shadow-lg shadow-slate-100">
                  <div className="border-b border-slate-200 pb-4">
                    <h2 className="font-serif text-xl sm:text-2xl text-slate-950 tracking-tight">Sovereign Configured Properties</h2>
                    <p className="text-slate-500 text-xs font-sans mt-1">Adjust high-end secure preferences governed by the international stay councils.</p>
                  </div>

                  <div className="flex flex-col gap-4 mt-6 text-xs font-sans text-slate-500">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">VIP Sovereign Name</span>
                        <span className="text-slate-900 text-sm font-bold">{user.name}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">VIP Passport Account</span>
                        <span className="text-slate-900 text-sm font-mono font-bold">#{user.passportAccount}</span>
                      </div>
                    </div>

                    <div className="h-[1px] bg-slate-100 my-2" />

                    <div>
                      <span className="text-[8px] font-mono text-slate-405 uppercase block tracking-widest mb-1.5 font-bold">Preferred Butler Custom Attributes</span>
                      <p className="text-slate-500 text-xs leading-relaxed font-light mb-3">These preferences will automatically sync into the in-suite pre-arrival checklists.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          "Prefer organic high-altitude Darjeeling tea served at 08:30",
                          "Pre-loaded classical ambient piano playlists in bedroom panels",
                          "Room scenting capped strictly with sandalwood oil formulations",
                          "Automatic luggage unpacking & tailored pressing upon entry"
                        ].map((pref, i) => (
                          <div key={i} className="flex gap-2.5 items-start p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                            <CheckCircle2 className="w-4 h-4 text-gold-550 shrink-0 mt-0.5" />
                            <span className="text-[11px] text-slate-700 font-semibold leading-normal">{pref}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="h-[1px] bg-slate-100 my-2" />

                    <div className="flex gap-3 bg-gold-50 border border-gold-300 p-4.5 rounded-2xl text-xs text-slate-800 shadow-xs">
                      <Crown className="w-5 h-5 text-gold-650 shrink-0 mt-0.5" />
                      <div className="text-left leading-normal font-sans">
                        <span className="text-xs text-gold-800 font-bold block">Ambassador Club Sovereign Tier</span>
                        <p className="text-[11px] text-slate-655 font-semibold leading-relaxed mt-1">Your luxury level qualifies you for complimentary airport helicopter drop-offs and sovereign suite upgrades across our entire elite chateaux roster.</p>
                      </div>
                    </div>

                    <div className="h-[1px] bg-slate-100 my-2" />

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 bg-slate-50/70 p-4.5 rounded-2xl border border-slate-200">
                      <div className="text-left">
                        <span className="text-slate-850 text-xs font-bold block">Sever Transient Identity Link</span>
                        <span className="text-[10px] text-slate-450 font-mono block mt-1 leading-normal">Clears safe harbor coordinates, active suite tracking, and local biometric tokens instantly.</span>
                      </div>
                      <button
                        onClick={() => {
                          logoutUser();
                          navigate('/');
                        }}
                        className="px-5 py-2.5 rounded-full bg-rose-50 border border-rose-250 text-rose-700 hover:bg-rose-600 hover:text-white text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-xs cursor-pointer active:scale-95 shrink-0"
                      >
                        Disconnect Token
                      </button>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
