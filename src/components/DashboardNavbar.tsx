import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Bell, User, LogOut, BellOff } from "lucide-react";
import { auth } from "../lib/firebase";
import { signOut } from "firebase/auth";
import { motion, AnimatePresence } from "motion/react";

export default function DashboardNavbar() {
  const user = auth.currentUser;
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav className="sticky top-0 z-[100] w-full border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-pink flex items-center justify-center glow-purple group-hover:scale-110 transition-transform">
            <span className="text-white font-black text-xl italic font-display">Q</span>
          </div>
          <span className="text-2xl font-black font-display text-white tracking-tighter hidden sm:block">
            QueueLess
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-purple transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search services, hospitals, banks..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm text-white placeholder:text-white/20 outline-none focus:bg-white/10 focus:border-brand-purple/50 transition-all"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <div 
            className="relative"
            onMouseEnter={() => setShowNotifications(true)}
            onMouseLeave={() => setShowNotifications(false)}
          >
            <button className="relative w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all">
              <Bell size={20} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-brand-pink rounded-full glow-pink" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-80 bg-[#080808] border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-[110] backdrop-blur-2xl"
                >
                  <div className="p-6 bg-white/[0.02] border-b border-white/5">
                    <p className="text-xs font-bold text-white/40 uppercase tracking-[0.2em]">Live Notifications</p>
                  </div>
                  <div className="p-10 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/[0.03] flex items-center justify-center text-white/10">
                      <BellOff size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white">Quiet Zone</p>
                      <p className="text-[11px] text-white/20 leading-relaxed">No new notifications. We'll alert you when it's your turn in a queue.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white truncate max-w-[120px]">
                {user?.displayName || "Guest User"}
              </p>
              <p className="text-[10px] text-brand-purple font-bold uppercase tracking-widest">
                Customer
              </p>
            </div>
            <button 
              onClick={() => navigate("/profile")}
              className="w-12 h-12 rounded-2xl border-2 border-brand-purple/20 bg-brand-purple/10 flex items-center justify-center overflow-hidden hover:border-brand-purple/50 transition-all group"
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User size={24} className="text-brand-purple" />
              )}
            </button>
            <button 
              onClick={() => signOut(auth)}
              className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all group lg:ml-2"
              title="Sign Out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
