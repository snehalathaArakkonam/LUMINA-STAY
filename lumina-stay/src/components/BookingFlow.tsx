import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { 
  Check, ShieldCheck, CreditCard, Sparkles, 
  Globe, ArrowRight, ArrowLeft, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PREMIUM_ADD_ONS_LIST = [
  { id: 'ao-heli', label: 'VIP Helicopter Air Transfer', desc: 'Direct airport-to-resort helicopter transit bypassing all road crowds.', price: 450, icon: '🚁' },
  { id: 'ao-butler', label: '24/7 Royal Private Butler Care', desc: 'Bespoke suit pressing, customized gourmet breakfast prep, and excursions mapping.', price: 200, icon: '🤵' },
  { id: 'ao-caviar', label: 'Beluga Caviar & Dom Pérignon welcome tray', desc: 'Pre-chilled vintage champagne served alongside world-class caviar on custom mother-of-pearl plates.', price: 180, icon: '🍾' },
  { id: 'ao-spa', label: 'Sandalwood Deep-Tissue Private Spa Pass', desc: 'An unlimited access code to thermal therapy pools and personalized body massages.', price: 90, icon: '❂' }
];

export default function BookingFlow() {
  const navigate = useNavigate();
  const { bookingFlow, updateBookingFlow, toggleAddOnInFlow, submitBooking } = useLuminaStore();
  const [activeStep, setActiveStep] = useState(1);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [completedBooking, setCompletedBooking] = useState<any | null>(null);

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');

  const [validationError, setValidationError] = useState('');

  const hotel = bookingFlow.hotel;
  const room = bookingFlow.room;

  // Safe checks
  if (!hotel || !room) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center px-6 text-center pt-24">
        <Sparkles className="w-12 h-12 text-gold-500 mb-4 animate-bounce" />
        <h2 className="font-serif text-2xl text-slate-800 font-bold">No Active Reservation Session</h2>
        <p className="text-slate-500 text-sm mt-3 max-w-sm font-light leading-relaxed">
          Your reservation cart is currently silent. Explore our highly curated catalog elements and select your dream sanctuary room before checking out.
        </p>
        <button 
          onClick={() => navigate('/search')}
          className="mt-6 px-6 py-2.5 rounded-full border border-gold-400 hover:bg-gold-500 hover:text-white text-gold-700 transition font-sans text-xs uppercase font-bold"
        >
          Explore Sanctuaries
        </button>
      </div>
    );
  }

  const daysBookingCount = useMemo(() => {
    const diff = new Date(bookingFlow.checkOut).getTime() - new Date(bookingFlow.checkIn).getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [bookingFlow.checkIn, bookingFlow.checkOut]);

  // Handle manual steps navigations
  const handleNextStep = () => {
    if (activeStep === 1) {
      if (!formName || !formEmail || !formPhone) {
        setValidationError('Please complete all sovereign customer coordinates');
        return;
      }
      setValidationError('');
      updateBookingFlow({
        guestName: formName,
        guestEmail: formEmail,
        guestPhone: formPhone
      });
    }
    setActiveStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setActiveStep((prev) => Math.max(1, prev - 1));
  };

  const handleSimulatePaymentClearance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCVV) {
      setValidationError('Please complete your secure card credentials');
      return;
    }
    setValidationError('');
    setIsProcessingPayment(true);

    // Dynamic Razorpay simulated secure wait gates
    setTimeout(() => {
      try {
        const ticket = submitBooking();
        setCompletedBooking(ticket);
        setIsProcessingPayment(false);
        setActiveStep(4);
      } catch (err) {
        console.error(err);
        setIsProcessingPayment(false);
      }
    }, 2200);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 md:px-12">
      
      {/* Background Ambience Orbs */}
      <div className="absolute top-[10%] left-[10%] w-96 h-96 rounded-full bg-gold-200/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-80 h-80 rounded-full bg-indigo-100/30 blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Progress Timeline Board (Only visible for steps 1-3) */}
        {activeStep < 4 && (
          <div className="flex flex-col items-center mb-14 select-none">
            <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 uppercase font-bold mb-4">
              ✦ SECURE CLEARANCE TIMELINE
            </span>
            <div className="flex items-center gap-4 w-full max-w-lg">
              {[
                { step: 1, label: "Credentials" },
                { step: 2, label: "Add-Ons" },
                { step: 3, label: "Clearing" }
              ].map((item, idx) => (
                <div key={item.step} className="flex-1 flex items-center relative">
                  <div className="flex flex-col items-center w-full">
                    <div className={`w-8.5 h-8.5 rounded-full border flex items-center justify-center text-xs font-mono font-bold transition-all ${
                      activeStep === item.step 
                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white border-white shadow-md shadow-gold-100'
                        : activeStep > item.step
                          ? 'bg-emerald-500 text-white border-transparent'
                          : 'bg-white border-slate-200 text-slate-400'
                    }`}>
                      {activeStep > item.step ? <Check className="w-4 h-4 stroke-[3px]" /> : item.step}
                    </div>
                    <span className={`text-[10px] font-mono uppercase tracking-wider mt-2.5 font-bold ${activeStep === item.step ? 'text-slate-900' : 'text-slate-400'}`}>
                      {item.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <div className={`absolute top-4.5 left-[64%] right-[-36%] h-[1.5px] ${activeStep > item.step ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workspace Dual Columns Splitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          
          {/* LEFT SIDE: STEP WORKFLOW CHANNELS (7 Cols) */}
          <div className="lg:col-span-7">
            
            <AnimatePresence mode="wait">
              
              {/* STEP 1: GUEST CREDENTIALS COLLECTION (Credentials) */}
              {activeStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  className="glass-panel p-6 sm:p-8 rounded-3xl border-white bg-white/70 shadow-lg"
                >
                  <div>
                    <h2 className="font-serif text-2.5xl text-slate-950 font-light tracking-tight">Sovereign Traveler Credentials</h2>
                    <p className="text-slate-500 text-xs font-sans mt-1">Please enter matching coordinates for passport scanning at aircraft boarding.</p>
                  </div>

                  <div className="flex flex-col gap-4.5 text-left mt-6">
                    <div>
                      <label className="text-[10px] font-mono text-slate-400 block uppercase mb-1.5 font-bold tracking-wider">Full Legal Name</label>
                      <input 
                        type="text" 
                        placeholder="Emperor / Duchess Name"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-white p-4 text-xs border border-slate-200 focus:border-gold-400 focus:ring-1 focus:ring-gold-300 rounded-2xl text-slate-800 focus:outline-none placeholder-slate-400 tracking-wide font-medium shadow-inner"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block uppercase mb-1.5 font-bold tracking-wider">Private Email Protocol</label>
                        <input 
                          type="email" 
                          placeholder="VIP.Sovereign@domain.com"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          className="w-full bg-white p-4 text-xs border border-slate-200 focus:border-gold-400 focus:ring-1 focus:ring-gold-300 rounded-2xl text-slate-800 focus:outline-none placeholder-slate-400 tracking-wide font-medium shadow-inner"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block uppercase mb-1.5 font-bold tracking-wider">Secret Security Contacts</label>
                        <input 
                          type="tel" 
                          placeholder="+1 (555) 018-9922"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          className="w-full bg-white p-4 text-xs border border-slate-200 focus:border-gold-400 focus:ring-1 focus:ring-gold-300 rounded-2xl text-slate-800 focus:outline-none placeholder-slate-400 tracking-wide font-medium shadow-inner"
                        />
                      </div>
                    </div>
                  </div>

                  {validationError && (
                    <span className="text-red-500 font-mono text-xs text-left mt-3 block">• {validationError}</span>
                  )}

                  <div className="border-t border-slate-100 pt-6 mt-6 flex justify-end">
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-105 text-white font-bold tracking-wider font-sans text-xs uppercase flex items-center gap-2 cursor-pointer transition shadow-md shadow-gold-100/40"
                    >
                      Assign Add-Ons <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: ELITE ADD-ONS PRIVILEGES ARRAY SELECTION */}
              {activeStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  className="glass-panel p-6 sm:p-8 rounded-3xl border-white bg-white/70 shadow-lg"
                >
                  <div>
                    <h2 className="font-serif text-2.5xl text-slate-950 font-light tracking-tight">Custom Sovereign Add-Ons</h2>
                    <p className="text-slate-500 text-xs font-sans mt-1">Select optional privilege upgrades. Toggling live recalculates invoice billing aggregates.</p>
                  </div>

                  <div className="flex flex-col gap-4 text-left mt-6">
                    {PREMIUM_ADD_ONS_LIST.map((ao) => {
                      const isSelected = bookingFlow.addOns.includes(ao.label);
                      return (
                        <div 
                          key={ao.id}
                          onClick={() => toggleAddOnInFlow(ao.label, ao.price)}
                          className={`p-4 rounded-3xl border transition flex gap-4 items-center cursor-pointer text-left ${isSelected ? 'border-gold-500 bg-gold-50/50 shadow-inner' : 'border-slate-200 bg-white/50 hover:border-gold-300'}`}
                        >
                          <span className="text-2xl h-12 w-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">{ao.icon}</span>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-slate-950 text-xs font-bold font-sans">{ao.label}</h4>
                            <p className="text-slate-500 text-[11px] font-sans font-light mt-0.5 leading-relaxed">{ao.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs text-gold-700 font-mono font-bold">+${ao.price}</span>
                            <span className="text-[9px] text-slate-400 block font-mono">/ stay</span>
                            <div className={`mt-2 w-5 h-5 rounded-md border flex items-center justify-center transition mx-auto ${isSelected ? 'border-gold-500 bg-gold-500 text-white' : 'border-slate-200 bg-white'}`}>
                              {isSelected && <Check className="w-3.5 h-3.5 stroke-[3.5px] text-white" />}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-slate-100 pt-6 mt-6 flex justify-between items-center">
                    <button
                      onClick={handlePrevStep}
                      className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Client Credentials
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:brightness-105 text-white font-bold tracking-wider font-sans text-xs uppercase flex items-center gap-2 cursor-pointer transition shadow-md shadow-gold-100/40"
                    >
                      Clearing Gateway <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: FINANCIAL SECURE PAYMENT GATEWAY INLINE SIMULATOR */}
              {activeStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  className="glass-panel p-6 sm:p-8 rounded-3xl border-white bg-white/70 shadow-lg relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-500" />

                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h2 className="font-serif text-2.5xl text-slate-950 font-light tracking-tight">Clearing Secure Merchant Gateway</h2>
                      <p className="text-slate-500 text-xs font-sans mt-0.5">Authorized through 3D encrypted bank signature systems.</p>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-250 text-emerald-800 p-2 text-[10px] rounded-xl flex items-center gap-1 font-mono uppercase tracking-widest scale-90 shrink-0 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> SECURED
                    </div>
                  </div>

                  {/* Payment checkout card styling mimicking high-fidelity Razorpay overlay */}
                  <form onSubmit={handleSimulatePaymentClearance} className="flex flex-col gap-5 text-left bg-slate-50 border border-slate-200 p-5 rounded-2xl shadow-inner mt-6">
                    <div className="flex justify-between items-center border-b border-slate-200/80 pb-3 mb-1">
                      <span className="text-[10px] font-mono text-slate-400 font-bold tracking-wider block">LUMINA STAY ENCRYPTED DEPOSIT</span>
                      <CreditCard className="w-4 h-4 text-slate-400" />
                    </div>

                    <div>
                      <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold tracking-wider">Sovereign Credit Card Number</label>
                      <input 
                        type="text" 
                        placeholder="4111 •••• •••• 9922 (Visa Black / Centurion Exclusive)"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength={19}
                        disabled={isProcessingPayment}
                        className="w-full bg-white border border-slate-200 p-3.5 text-xs focus:border-gold-500 rounded-xl text-slate-800 focus:outline-none font-mono shadow-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold tracking-wider">Expiration (MM/YY)</label>
                        <input 
                          type="text" 
                          placeholder="12/29"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          maxLength={5}
                          disabled={isProcessingPayment}
                          className="w-full bg-white border border-slate-200 p-3.5 text-xs focus:border-gold-500 rounded-xl text-slate-800 focus:outline-none font-mono shadow-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-mono text-slate-400 block uppercase mb-1 font-bold tracking-wider">Secured Code (CVV)</label>
                        <input 
                          type="password" 
                          placeholder="•••"
                          value={cardCVV}
                          onChange={(e) => setCardCVV(e.target.value)}
                          maxLength={4}
                          disabled={isProcessingPayment}
                          className="w-full bg-white border border-slate-200 p-3.5 text-xs focus:border-gold-500 rounded-xl text-slate-800 focus:outline-none font-mono shadow-sm"
                        />
                      </div>
                    </div>

                    {validationError && (
                      <span className="text-red-500 font-mono text-xs text-left">• {validationError}</span>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessingPayment}
                      className="w-full mt-4 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 disabled:grayscale disabled:hover:bg-emerald-500 text-white font-bold tracking-wider font-sans text-xs uppercase flex items-center justify-center gap-2 cursor-pointer transition shadow-md shadow-emerald-100"
                    >
                      {isProcessingPayment ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          Clearing sovereign funds SECURELY...
                        </>
                      ) : (
                        <>
                          Authorize Deposit Clearance Of ${bookingFlow.totalPrice}
                        </>
                      )}
                    </button>
                  </form>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={isProcessingPayment}
                      className="flex items-center gap-1.5 hover:text-slate-800 font-bold transition disabled:opacity-50 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Edit Privileges
                    </button>
                    <span>✦ Encrypted TLS 1.3 Card Ledger Protections</span>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: MAJESTIC GOLD SOVEREIGN RESERVATION BOARDING PASS SYSTEM */}
              {activeStep === 4 && completedBooking && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col gap-6"
                >
                  {/* Breathtaking sovereign receipt design representing the luxury feel */}
                  <div className="bg-gradient-to-br from-[#ffffff] via-[#fbfaf6] to-[#f4f2ea] border border-gold-300/65 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl text-left selection-none">
                    
                    {/* Background faint lines mimicking bank bonds securities */}
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gold-200/10 mix-blend-multiply blur-xl pointer-events-none" />

                    {/* Sovereign gold top crest seal */}
                    <div className="flex justify-between items-start border-b border-gold-300/30 pb-6 mb-6 gap-4">
                      <div className="text-left">
                        <span className="text-[10px] font-mono text-gold-700 font-bold tracking-[0.25em] block uppercase mb-1">SOVEREIGN RESERVATION STATEMENT</span>
                        <h3 className="font-serif text-2.5xl text-slate-950 font-light">LUMINA STAY boarding voucher</h3>
                      </div>
                      <div className="w-10 h-10 rounded-full border border-gold-300/60 bg-gradient-to-tr from-gold-500 to-gold-600 flex items-center justify-center font-serif text-white text-base font-bold shadow-sm">
                        L
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                      <div className="flex flex-col gap-4.5 text-left font-sans text-xs text-slate-500">
                        <div>
                          <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Sovereign Holder</span>
                          <span className="text-slate-950 font-bold text-sm">{completedBooking.guestName}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Hotel Sanctuary Destination</span>
                          <span className="text-slate-950 font-bold text-sm">{completedBooking.hotelName}</span>
                          <span className="text-slate-500 block text-[11px] font-mono mt-0.5 font-semibold">{completedBooking.location}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Chamber Room Class Assigned</span>
                          <span className="text-gold-700 font-bold font-mono text-sm">{completedBooking.roomName}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4.5 text-left font-sans text-xs text-slate-500 border-t md:border-t-0 md:border-l border-gold-200 pb-2 md:pb-0 pt-6 md:pt-0 md:pl-8">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Check In Air transfer</span>
                            <span className="text-slate-950 font-bold font-mono text-sm">{completedBooking.checkIn}</span>
                          </div>
                          <div>
                            <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Check Out Carriage</span>
                            <span className="text-slate-950 font-bold font-mono text-sm">{completedBooking.checkOut}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-1">
                          <div>
                            <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Escorts Registered</span>
                            <span className="text-slate-950 font-bold">{completedBooking.guests} Traveler{completedBooking.guests > 1 ? 's' : ''}</span>
                          </div>
                          <div>
                            <span className="text-[8px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">Authorization Code</span>
                            <span className="text-gold-700 font-bold font-mono uppercase tracking-wider">{completedBooking.id}</span>
                          </div>
                        </div>

                        <div className="pt-2">
                          <span className="text-[8px] font-mono text-slate-400 block tracking-wider mb-1 uppercase font-bold">Clearing Deposit paid</span>
                          <span className="text-slate-950 text-base font-bold font-mono">${completedBooking.totalPrice} Premium Tariff</span>
                        </div>
                      </div>
                    </div>

                    {/* Elite priviliges checklist logs */}
                    {completedBooking.addOns.length > 0 && (
                      <div className="bg-white/95 border border-slate-200/80 p-4.5 rounded-2xl mb-6 shadow-sm">
                        <span className="text-[8px] font-mono text-gold-700 tracking-wider block uppercase font-bold mb-2">CUSTOM AMENITY PRIVILEGES SECURED</span>
                        <div className="flex flex-col gap-1.5 text-left">
                          {completedBooking.addOns.map((add: string, index: number) => (
                            <span key={index} className="text-xs text-slate-700 font-semibold font-sans flex items-center gap-2">
                              <span className="w-1 h-1 bg-gold-450 rounded-full" /> {add}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Printable signature QR code structure */}
                    <div className="border-t border-gold-300/30 pt-6 flex flex-col sm:flex-row justify-between items-center gap-6">
                      <div className="text-left w-full sm:w-auto">
                        <span className="text-[9px] font-mono text-slate-400 uppercase block tracking-wider mb-1 font-bold">SOVEREIGN AIRPORT SCAN CODE</span>
                        <div className="h-6 w-52 bg-slate-100 text-slate-500 rounded border border-slate-200/60 flex items-center justify-center p-1 font-mono text-[9px] tracking-[0.55em] selection-none overflow-hidden">
                          ||||| | ||| |||| || ||| | ||| |||| |
                        </div>
                      </div>

                      <div className="flex gap-4 w-full sm:w-auto justify-end">
                        <button 
                          onClick={() => navigate('/dashboard')}
                          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold font-sans uppercase shadow-md transition hover:brightness-105 active:scale-95 cursor-pointer"
                        >
                          My Dashboard Lobby
                        </button>
                        <button 
                          onClick={() => {
                            window.print();
                          }}
                          className="px-6 py-2.5 rounded-full border border-slate-200 hover:border-gold-300 text-slate-600 hover:text-slate-800 shadow-sm shadow-slate-150 bg-white text-xs font-bold font-sans uppercase transition cursor-pointer"
                        >
                          Print Voucher Pass
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>

          </div>

          {/* RIGHT COLUMN: BOOKING SUM SUMMARY SIDE DETAILS STICKY (5 Cols) */}
          {activeStep < 4 && (
            <div className="lg:col-span-5 lg:sticky lg:top-24 select-none">
              
              <div className="glass-panel p-6 rounded-3xl border-white bg-white/70 flex flex-col gap-5 text-left shadow-lg relative">
                
                {/* Visual hotel preview header */}
                <div className="relative h-32 rounded-2xl overflow-hidden mb-1 shadow-sm">
                  <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 flex flex-col text-left">
                    <span className="text-[8px] font-mono text-gold-450 uppercase tracking-widest font-bold">{hotel.type}</span>
                    <h4 className="text-white text-xs font-bold font-sans whitespace-nowrap overflow-hidden text-ellipsis max-w-xs">{hotel.name}</h4>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-2.5 font-bold">RESERVATION MATRIX STATUS</span>
                  <div className="flex flex-col gap-2 font-sans text-xs">
                    <div className="flex justify-between text-slate-500">
                      <span>Room Choice Suite</span>
                      <span className="font-mono text-slate-900 font-bold whitespace-nowrap">{room.name}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Nights Duration</span>
                      <span className="font-mono text-slate-900 font-bold">{daysBookingCount} night{daysBookingCount > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Sovereigns Registered</span>
                      <span className="font-mono text-slate-900 font-bold">{bookingFlow.guests} Traveler{bookingFlow.guests > 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>

                {/* Add-ons detailed selected lists */}
                {bookingFlow.addOns.length > 0 && (
                  <div className="border-t border-slate-100 pt-4 mt-1">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-2.5 font-bold">SELECTED PRIVILEGES upgrading</span>
                    <div className="flex flex-col gap-2 font-sans text-xs text-slate-500">
                      {bookingFlow.addOns.map((add, idx) => {
                        const originalObj = PREMIUM_ADD_ONS_LIST.find(p => p.label === add);
                        return (
                          <div key={idx} className="flex justify-between items-center">
                            <span className="truncate pr-4">• {add}</span>
                            <span className="font-mono text-slate-900 font-bold shrink-0">+${originalObj?.price || 0}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Final aggregated clearing price logs */}
                <div className="border-t border-slate-100 pt-4 mt-1">
                  <div className="flex justify-between items-baseline text-slate-900">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-405 font-bold">FUNDS Clearing Invoice</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold font-mono text-gold-700">${bookingFlow.totalPrice}</span>
                      <span className="text-[10px] text-slate-400 font-mono">USD</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 p-3 rounded-2xl text-[9px] font-mono text-slate-500 leading-normal shadow-inner">
                  <Globe className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>The custom currency protocol is USD. No extra hotel fees or checkout tax will be billed by the property hosts.</span>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
