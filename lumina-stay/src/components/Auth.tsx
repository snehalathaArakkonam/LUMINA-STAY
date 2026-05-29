import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Shield, User, Mail, Lock, Sparkles, 
  ArrowRight, CheckCircle2, ShieldX, HelpCircle, 
  Globe, Fingerprint, Eye, EyeOff
} from 'lucide-react';
// @ts-ignore
import appIcon from '../assets/images/app_icon_1780051191027.png';

export default function Auth() {
  const navigate = useNavigate();
  const { loginUser, user } = useLuminaStore();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Form helpers
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Forgot Password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email) {
      setErrorMsg('Please state a valid sovereign registry email.');
      return;
    }
    if (password.length < 5) {
      setErrorMsg('Sovereign credentials must exceed 5 code keys.');
      return;
    }
    if (isSignUp && !name) {
      setErrorMsg('Please disclose your sovereign alias / name.');
      return;
    }

    setIsSubmitting(true);

    // Simulate authenticating through high-level encrypted protocols
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      const guestName = isSignUp ? name : email.split('@')[0].replace('.', ' ');
      // Standardize Capitalization
      const displayName = guestName
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

      loginUser(displayName, email);

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 1800);
  };

  const handleSSORegistry = (platform: 'Google' | 'Apple') => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      loginUser(`Sovereign Client (${platform})`, `vip.${platform.toLowerCase()}@lumina.com`);

      setTimeout(() => {
        navigate('/dashboard');
      }, 1800);
    }, 1500);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSuccess(true);
    setTimeout(() => {
      setShowForgotModal(false);
      setForgotSuccess(false);
      setForgotEmail('');
    }, 3000);
  };

  return (
    <div className="relative min-h-screen py-24 px-6 flex items-center justify-center overflow-hidden bg-slate-50">
      
      {/* High-quality background image of a luxurious hotel at dusk / soft travel scene */}
      <div className="absolute inset-0 z-0 select-none">
        <img 
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80" 
          alt="Lumina Sanctuary Dusk" 
          className="w-full h-full object-cover opacity-20 filter scale-102 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/70 to-slate-50" />
      </div>

      {/* Floating Aurora Gradients for the soft light theme */}
      <div className="absolute top-[10%] left-[15%] w-[600px] h-[600px] rounded-full bg-radial-gradient(ellipse at center, rgba(14,165,233,0.06) 0%, transparent 65%) pointer-events-none filter blur-2xl" />
      <div className="absolute bottom-[10%] right-[15%] w-[600px] h-[600px] rounded-full bg-radial-gradient(ellipse at center, rgba(168,85,247,0.06) 0%, transparent 65%) pointer-events-none filter blur-2xl" />
      <div className="absolute top-[35%] right-[25%] w-[500px] h-[500px] rounded-full bg-radial-gradient(ellipse at center, rgba(234,179,8,0.05) 0%, transparent 65%) pointer-events-none filter blur-2xl" />

      {/* Main Glass Content Wrapper */}
      <div className="relative z-10 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="auth-card"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 sm:p-11 rounded-[2.5rem] bg-white/40 border border-white/60 backdrop-blur-2xl shadow-[0_24px_50px_rgba(0,0,0,0.05)] relative overflow-hidden"
            >
              {/* Premium top subtle gold hair-line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
              
              {/* Brand Identity */}
              <div className="flex flex-col items-center mb-8 text-center">
                <motion.div 
                  className="w-12 h-12 rounded-full border border-amber-500/30 bg-white/60 flex items-center justify-center p-0.5 shadow-sm mb-3"
                  whileHover={{ scale: 1.05, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <img 
                    src={appIcon} 
                    alt="Lumina Identity" 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-amber-800/80 font-semibold mb-1">
                  Sovereign Ingress
                </span>
                <h1 className="text-3xl font-serif text-slate-900 font-light tracking-tight mt-1">
                  LUMINA <span className="bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent italic font-bold">STAY</span>
                </h1>
                
                <h2 className="text-xl font-serif font-light text-slate-800 mt-4">
                  {isSignUp ? "Begin Your Journey" : "Welcome Back"}
                </h2>
                
                <p className="text-slate-500 text-[11px] font-sans font-light mt-2 max-w-xs leading-normal">
                  Unlock access to elite global sanctuaries and custom travel portfolios under absolute confidentiality.
                </p>
              </div>

              {/* Toggle switch between Login & Sign Up */}
              <div className="relative flex p-1 bg-slate-200/50 border border-slate-200/80 rounded-full mb-8 select-none">
                <div className="absolute inset-y-1 left-1 right-1 pointer-events-none">
                  <motion.div 
                    className="h-full bg-white shadow-sm border border-slate-200/30 rounded-full"
                    layoutId="auth-pill-slider"
                    style={{
                      width: '50%',
                      x: isSignUp ? '100%' : '0%'
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => { setIsSignUp(false); setErrorMsg(''); }}
                  className={`w-1/2 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-center z-10 transition-colors duration-400 cursor-pointer ${!isSignUp ? 'text-slate-900' : 'text-slate-400 hover:text-slate-650'}`}
                >
                  Guest Access
                </button>
                <button
                  type="button"
                  onClick={() => { setIsSignUp(true); setErrorMsg(''); }}
                  className={`w-1/2 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-center z-10 transition-colors duration-400 cursor-pointer ${isSignUp ? 'text-slate-900' : 'text-slate-400 hover:text-slate-650'}`}
                >
                  New Registry
                </button>
              </div>

              {/* Error Display */}
              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-5 p-3 rounded-xl bg-rose-500/5 border border-rose-250 text-[11px] font-sans text-rose-700 flex items-center gap-2.5 text-left"
                  >
                    <ShieldX className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Credentials Input Fields */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                
                {/* DYNAMIC FULL NAME ALIAS FIELD */}
                <AnimatePresence mode="popLayout">
                  {isSignUp && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <label className="text-[9px] font-mono font-bold uppercase text-slate-700 tracking-wider block mb-2">
                        Sovereign Legal Alias
                      </label>
                      <div className="relative group/input">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within/input:text-amber-700 transition" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Sarah Jenkins"
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/50 border border-slate-205 focus:border-amber-600/70 focus:bg-white/80 focus:ring-4 focus:ring-amber-500/5 text-slate-800 font-sans text-xs font-light outline-none transition"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* EMAIL ADDRESS */}
                <div>
                  <label className="text-[9px] font-mono font-bold uppercase text-slate-700 tracking-wider block mb-2">
                    Direct Contact Vector (Email)
                  </label>
                  <div className="relative group/input">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within/input:text-amber-700 transition" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. resident@lumina.com"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/50 border border-slate-205 focus:border-amber-600/70 focus:bg-white/80 focus:ring-4 focus:ring-amber-500/5 text-slate-800 font-sans text-xs font-light outline-none transition"
                    />
                  </div>
                </div>

                {/* SECRET CODE KEY (PASSWORD) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[9px] font-mono font-bold uppercase text-slate-700 tracking-wider">
                      Secret Code Key (Password)
                    </label>
                    {!isSignUp && (
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(true)}
                        className="text-[9px] font-mono font-bold text-amber-700 hover:text-amber-800 uppercase tracking-wider transition cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative group/input">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within/input:text-amber-700 transition" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-white/50 border border-slate-205 focus:border-amber-600/70 focus:bg-white/80 focus:ring-4 focus:ring-amber-500/5 text-slate-800 font-sans text-xs font-light outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800 transition"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* LOGIN SUBMIT BUTTON WITH SPRINGY MAGNETIC FEEL */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 relative overflow-hidden group py-4.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-white font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
                  whileHover={{ scale: 1.015, y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                >
                  {isSubmitting ? (
                    <>
                      <Compass className="w-4 h-4 animate-spin text-white" />
                      Authenticating covenant...
                    </>
                  ) : (
                    <>
                      <span>{isSignUp ? "Create Account" : "Login"}</span>
                      <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                  {/* Luxury gold hover glare loop */}
                  <span className="absolute -inset-x-12 top-0 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:animate-shimmer" />
                </motion.button>
              </form>

              {/* Integration Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="h-[1px] bg-slate-200 flex-1" />
                <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest">or continue with</span>
                <div className="h-[1px] bg-slate-200 flex-1" />
              </div>

              {/* Google & Apple SSO Credentials integration */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSSORegistry('Google')}
                  className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-white/70 border border-slate-200 shadow-sm hover:border-amber-500/40 hover:bg-slate-50 text-slate-650 hover:text-slate-900 font-mono text-[10px] font-bold uppercase tracking-wider transition cursor-pointer active:scale-95"
                >
                  <svg className="w-3.5 h-3.5 h-auto text-amber-700 shrink-0" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.71 0 3.28.618 4.5 1.648l2.43-2.43C17.435 1.83 14.935 1 12.24 1c-5.523 0-10 4.477-10 10s4.477 10 10 10c5.782 0 9.61-4.06 9.61-9.78 0-.61-.054-1.2-.16-1.785h-9.45z"/>
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => handleSSORegistry('Apple')}
                  className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-white/70 border border-slate-200 shadow-sm hover:border-amber-500/40 hover:bg-slate-50 text-slate-650 hover:text-slate-900 font-mono text-[10px] font-bold uppercase tracking-wider transition cursor-pointer active:scale-95"
                >
                  <svg className="w-3.5 h-3.5 fill-current text-slate-800 shrink-0" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.12 1.84-.98 2.94.1.08 2.15-.52 2.81-1.33z"/>
                  </svg>
                  Apple
                </button>
              </div>

              {/* Bottom direct trigger phrase toggle */}
              <p className="mt-8 text-[10px] font-mono text-slate-400 font-bold tracking-normal uppercase text-center leading-relaxed">
                {isSignUp ? (
                  <>
                    Already have an account?{' '}
                    <button 
                      onClick={() => setIsSignUp(false)} 
                      type="button"
                      className="text-amber-700 underline hover:text-amber-805 transition shrink-0 inline cursor-pointer"
                    >
                      Login
                    </button>
                  </>
                ) : (
                  <>
                    Don&apos;t have an account?{' '}
                    <button 
                      onClick={() => setIsSignUp(true)} 
                      type="button"
                      className="text-amber-700 underline hover:text-amber-805 transition shrink-0 inline cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </p>

            </motion.div>
          ) : (
            /* DYNAMIC SUCCESS REDIRECT OVERLAY SCREEN */
            <motion.div
              key="auth-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-10 py-16 rounded-[2.5rem] bg-white/70 border border-white/60 backdrop-blur-3xl text-center shadow-lg relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                className="w-20 h-20 rounded-full border-2 border-emerald-500 bg-emerald-500/10 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-pulse" />
              </motion.div>

              <span className="text-[10px] font-mono text-emerald-700 tracking-[0.25em] -mt-1 font-bold uppercase block mb-2">
                VERIFICATION SUCCESSFUL
              </span>
              <h3 className="font-serif text-2xl text-slate-900 font-light mt-2">
                Sovereign Access <span className="text-amber-700 italic font-bold">Granted</span>
              </h3>
              <p className="text-slate-500 text-xs font-sans font-light mt-4 max-w-sm mx-auto leading-relaxed">
                Re-mapping custom layout portals. Elevating your credentials portfolio key access protocols seamlessly.
              </p>
              
              <div className="flex justify-center items-center gap-1.5 mt-8.5 text-amber-700">
                <Compass className="w-4 h-4 animate-spin" />
                <span className="text-[10px] font-mono text-slate-505 font-bold uppercase tracking-widest">Opening sanctuary portal...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DETAILED FORGOT PASSWORD OVERLAY DIALOG */}
      <AnimatePresence>
        {showForgotModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Soft backdrop blur filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForgotModal(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md p-7 sm:p-9 rounded-[2rem] bg-white border border-slate-205 shadow-2xl z-10 text-left text-slate-800"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
              
              <h3 className="text-2xl font-serif font-light text-slate-800 flex items-center gap-2">
                <Fingerprint className="w-6 h-6 text-amber-700 animate-pulse shrink-0" />
                Key <span className="bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent italic font-bold">Recovery</span>
              </h3>
              <p className="text-slate-500 text-xs mt-3 leading-relaxed font-light font-sans">
                Broadcasting security sign-keys. We will dispatch digital links to safely restore premium profile logins with ease.
              </p>

              <AnimatePresence mode="wait">
                {!forgotSuccess ? (
                  <form onSubmit={handleForgotPasswordSubmit} className="mt-6 flex flex-col gap-4">
                    <div>
                      <label className="text-[8px] font-mono font-bold uppercase text-slate-505 tracking-widest block mb-2">
                        Registered Email vector
                      </label>
                      <input
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="e.g. resident@lumina.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-205 focus:border-amber-600 focus:bg-white focus:ring-4 focus:ring-amber-550/5 text-slate-800 font-sans text-xs outline-none transition"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-white font-mono font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-98 cursor-pointer"
                    >
                      Broadcast recovery signal
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-emerald-800 flex flex-col gap-2.5 items-center justify-center text-center font-sans"
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 animate-bounce" />
                    <div>
                      <span className="font-bold text-slate-900 block">Encryption Signal Dispatched!</span>
                      <p className="text-[11px] text-slate-550 font-light leading-relaxed mt-1">
                        Sovereign verification triggers deployed to {forgotEmail}. Please verify your inbox folders.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 pt-4.5 border-t border-slate-100 text-center">
                <button
                  onClick={() => setShowForgotModal(false)}
                  className="text-[10px] font-mono tracking-wider font-bold uppercase text-slate-400 hover:text-slate-700 transition cursor-pointer"
                >
                  Return to access gates
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
