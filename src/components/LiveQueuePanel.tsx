import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Users, ArrowRight, X, AlertCircle } from "lucide-react";

interface LiveQueuePanelProps {
  activeQueue: {
    businessName: string;
    token: string;
    position: number;
    waitTime: number;
  } | null;
  onLeave: () => void;
}

export default function LiveQueuePanel({ activeQueue, onLeave }: LiveQueuePanelProps) {
  return (
    <div className="lg:sticky lg:top-28 space-y-6">
      <AnimatePresence mode="wait">
        {activeQueue ? (
          <motion.div
            key="active"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="p-8 glass bg-brand-purple/10 border border-brand-purple/20 rounded-[2.5rem] relative overflow-hidden group shadow-[0_30px_60px_rgba(103,58,183,0.2)]"
          >
            {/* Animated Glow Backgroup */}
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(103,58,183,0.15)_0,transparent_50%)] animate-pulse" />

            <div className="relative z-10">
              <header className="flex justify-between items-start mb-10">
                <div>
                   <p className="text-[10px] font-bold text-brand-purple uppercase tracking-[0.2em] mb-2 font-display">Active Queue</p>
                   <h3 className="text-2xl font-bold text-white tracking-tight">{activeQueue.businessName}</h3>
                </div>
                <button 
                  onClick={onLeave}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={18} />
                </button>
              </header>

              {/* Token Display */}
              <div className="text-center mb-10 py-10 bg-white/5 border border-white/5 rounded-[2rem] relative group/token">
                <div className="absolute inset-0 bg-brand-purple/5 opacity-0 group-hover/token:opacity-100 transition-opacity" />
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] mb-3">Your Token</p>
                <p className="text-7xl font-black font-display italic text-white glow-purple">
                  #{activeQueue.token}
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-5 rounded-2xl bg-[#050505]/50 border border-white/5 space-y-1">
                   <Users size={16} className="text-brand-purple mb-2" />
                   <p className="text-2xl font-bold text-white leading-none">{activeQueue.position}</p>
                   <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">People Ahead</p>
                </div>
                <div className="p-5 rounded-2xl bg-[#050505]/50 border border-white/5 space-y-1">
                   <Clock size={16} className="text-brand-pink mb-2" />
                   <p className="text-2xl font-bold text-white leading-none">~{activeQueue.waitTime}m</p>
                   <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Est. Wait</p>
                </div>
              </div>

              <button className="w-full py-5 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
                View Digital Ticket 
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-10 glass border border-white/5 rounded-[2.5rem] flex flex-col items-center text-center space-y-6"
          >
            <div className="w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center text-white/10">
               <AlertCircle size={40} />
            </div>
            <div>
               <h3 className="text-xl font-bold text-white mb-2">No Active Queues</h3>
               <p className="text-sm text-white/30 leading-relaxed max-w-[200px] mx-auto">
                 Join a queue near you to track your status here in real-time.
               </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini Tip Card */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 bg-gradient-to-br from-brand-orange/10 to-transparent border border-brand-orange/20 rounded-2xl"
      >
        <p className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-2">Pro Tip</p>
        <p className="text-xs text-white/50 leading-relaxed italic font-light">
          "Enable push notifications in your settings to get alerts when you're 3 slots away from your turn."
        </p>
      </motion.div>
    </div>
  );
}
