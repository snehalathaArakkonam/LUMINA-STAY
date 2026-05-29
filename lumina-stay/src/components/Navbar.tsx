import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLuminaStore } from '../store';
import { Heart, Compass, Search, User, Sparkles, Fingerprint } from 'lucide-react';
import { motion } from 'motion/react';
// @ts-ignore
import appIcon from '../assets/images/app_icon_1780051191027.png';

export default function Navbar() {
  const location = useLocation();
  const { wishlist, user } = useLuminaStore();
  const activeWishlistCount = wishlist.length;

  const navItems = [
    { path: '/', label: 'Aether', icon: Compass },
    { path: '/search', label: 'Sanctuaries', icon: Search },
    { path: '/dashboard', label: 'My Sovereignty', icon: User }
  ];

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
      <nav className="pointer-events-auto w-full max-w-7xl mx-auto px-6 py-3 flex justify-between items-center bg-white/60 backdrop-blur-2xl border border-white/70 rounded-full shadow-[0_12px_44px_rgba(100,116,139,0.06)] hover:shadow-[0_16px_48px_rgba(191,161,95,0.11)] relative overflow-hidden transition-all duration-500">
        {/* Decorative top gold glimmer wire */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent blur-[1px]" />

        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-full overflow-hidden border border-gold-300/60 shadow-sm transition-transform duration-500 group-hover:scale-105">
            <img 
              src={appIcon} 
              alt="Lumina Stay Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-extrabold tracking-[0.16em] text-slate-900 font-sans group-hover:text-gold-600 transition-colors duration-300">
              LUMINA STAY
            </span>
            <span className="text-[8px] text-gold-600 tracking-[0.25em] -mt-1.5 font-mono font-bold uppercase">
              Sovereign Collection
            </span>
          </div>
        </Link>

        {/* Navigation Pill Controls */}
        <div className="flex items-center gap-1 bg-white/70 border border-slate-200/40 rounded-full p-1 shadow-inner shadow-slate-100/50 backdrop-blur-xl">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
                             (item.path === '/search' && location.pathname.startsWith('/hotel'));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative px-5 py-2 rounded-full flex items-center gap-1.5 text-xs transition-transform duration-300 active:scale-95"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-glow"
                    className="absolute inset-0 bg-gradient-to-r from-gold-50/90 to-gold-100/50 border border-gold-200/50 shadow-sm rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 relative z-10 transition-colors duration-300 ${isActive ? 'text-gold-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span className={`relative z-10 font-bold tracking-wider uppercase transition-colors duration-300 ${isActive ? 'text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-800'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Elite Membership Details */}
        <div className="flex items-center gap-3">
          {/* Wishlist Link Button */}
          <Link 
            to="/dashboard?tab=wishlist" 
            className="relative group p-2 rounded-full border border-slate-200/40 bg-white/85 hover:bg-white text-slate-505 hover:text-gold-600 transition-all shadow-sm shadow-slate-100 duration-300 active:scale-95"
          >
            <Heart className="w-3.5 h-3.5 group-hover:scale-110 transition-transform text-slate-600" />
            {activeWishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold-500 text-[9px] font-mono font-bold text-white ring-2 ring-white animate-pulse">
                {activeWishlistCount}
              </span>
            )}
          </Link>

          {/* Level Status Badge or Secure Ingress Trigger */}
          {user ? (
            <Link 
              to="/dashboard?tab=profile"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gold-200 bg-white/90 shadow-sans shadow-xs relative overflow-hidden group hover:border-gold-400 hover:bg-gold-500/5 transition cursor-pointer"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-[9px] tracking-wider font-mono text-gold-600 font-bold uppercase z-10">
                {user.name.split(' ')[0]}&apos;s Club
              </span>
            </Link>
          ) : (
            <Link 
              to="/auth"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-900 bg-slate-950 text-white font-mono text-[9px] font-bold tracking-wider uppercase hover:bg-gold-550 hover:border-gold-450 hover:text-slate-950 transition cursor-pointer"
            >
              <Fingerprint className="w-3 h-3 text-gold-450 shrink-0" />
              Secure Ingress
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
