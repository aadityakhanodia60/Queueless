import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, ChevronRight, Info } from "lucide-react";
import Button from "./Button";

interface QueueModalProps {
  isOpen: boolean;
  onClose: () => void;
  business: {
    name: string;
    type: string;
  } | null;
  onConfirm: () => void;
}

export default function QueueModal({ isOpen, onClose, business, onConfirm }: QueueModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      onConfirm();
      setSuccess(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050505]/95 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="w-full max-w-xl glass border border-white/10 rounded-[3rem] p-10 relative overflow-hidden bg-[#0a0a0a]"
          >
            {/* Top Right Close */}
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <AnimatePresence mode="wait">
              {!success ? (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <header>
                    <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple mb-6">
                      <Info size={32} />
                    </div>
                    <p className="text-[10px] font-bold text-brand-purple uppercase tracking-[0.2em] mb-2 font-display">Confirm Queue Entry</p>
                    <h2 className="text-4xl font-bold text-white tracking-tight leading-none mb-4">
                      Join {business?.name}
                    </h2>
                    <p className="text-white/40 text-lg font-light leading-relaxed">
                      You are about to join the virtual queue for <span className="text-white font-bold">{business?.type}</span>. You will receive real-time updates as you move up.
                    </p>
                  </header>

                  <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5 space-y-6">
                     <div className="flex justify-between items-center pb-6 border-b border-white/5">
                        <span className="text-sm font-bold text-white/40 uppercase tracking-widest">Entry Fee</span>
                        <span className="text-lg font-bold text-green-400">FREE</span>
                     </div>
                     <div className="flex justify-between items-center pb-6 border-b border-white/5">
                        <span className="text-sm font-bold text-white/40 uppercase tracking-widest">Notification</span>
                        <span className="text-sm font-bold text-white">In-App + Alerts</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-white/40 uppercase tracking-widest">Est. Turn</span>
                        <span className="text-lg font-bold text-white italic">24 Mins</span>
                     </div>
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      variant="outline" 
                      onClick={onClose}
                      className="flex-1 py-5"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleConfirm}
                      loading={loading}
                      className="flex-1 py-5"
                      icon={ChevronRight}
                    >
                      Confirm Entry
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center text-center space-y-8"
                >
                   <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-4 animate-bounce">
                      <CheckCircle2 size={56} />
                   </div>
                   <div>
                      <h2 className="text-4xl font-bold text-white mb-4 tracking-tighter">Joined Effectively!</h2>
                      <p className="text-white/40 text-lg font-light leading-relaxed">
                         You are now #12 in line at <span className="text-white font-bold">{business?.name}</span>. <br />
                         Keep this page open to track your status.
                      </p>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
