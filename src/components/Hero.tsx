import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Play, Users, Clock, Zap } from "lucide-react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Hero() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full custom-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-purple/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-pink/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-purple/10 border border-brand-purple/20 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-purple">
              Virtual Queueing Reimagined
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold font-display leading-[0.9] tracking-tighter mb-8 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            Skip the Line. <br />
            <span className="text-white">
              Own Your Time.
            </span>
          </h1>

          <p className="text-lg text-white/40 max-w-md mb-10 leading-relaxed font-light">
            Join queues virtually, track wait times live, and arrive exactly when it’s your turn. The future of service is here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Button size="lg" onClick={() => {
              if (isLoggedIn) navigate("/dashboard");
              else navigate("/get-started");
            }}>
              {isLoggedIn ? "Go to Dashboard" : "Start Queueing Now"}
            </Button>
            <Button variant="outline" size="lg" onClick={() => {
              const el = document.getElementById("features");
              el?.scrollIntoView({ behavior: "smooth" });
            }}>
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-10">
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-purple/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <p className="text-3xl font-black font-display text-white italic">99.9%</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30">System Uptime</p>
              </div>
            </div>
            
            <div className="w-px h-8 bg-white/10" />

            <div className="relative group">
              <div className="absolute inset-0 bg-brand-pink/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <p className="text-3xl font-black font-display text-white italic">2.4ms</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30">Avg Latency</p>
              </div>
            </div>

            <div className="w-px h-8 bg-white/10" />

            <div className="relative group">
              <div className="absolute inset-0 bg-brand-orange/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <p className="text-3xl font-black font-display text-white italic">12k+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30">Live Nodes</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Visuals */}
        <div className="relative h-[500px] md:h-[600px] flex items-center justify-center">
          {/* Animated Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] border border-white/5 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[550px] h-[550px] border border-white/5 rounded-full"
          />

          {/* Main Phone Mockup */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-20 w-[240px] h-[480px] bg-[#111] rounded-[3rem] p-3 border-4 border-white/10 shadow-2xl glass"
          >
            <div className="w-full h-full bg-[#050505] rounded-[2.5rem] overflow-hidden flex flex-col p-4">
              <div className="flex justify-between items-center mb-6 px-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-purple to-brand-pink flex items-center justify-center">
                   <span className="text-white text-xs font-bold">Q</span>
                </div>
                <div className="w-8 h-1 bg-white/20 rounded-full" />
              </div>

              <div className="space-y-4 px-2">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                   <p className="text-[10px] text-white/40 uppercase mb-1">Active Queue</p>
                   <h3 className="text-lg font-bold">Starbucks Coffee</h3>
                   <div className="mt-4 flex items-end justify-between">
                      <div>
                         <p className="text-2xl font-bold font-display text-brand-pink">#24</p>
                         <p className="text-[10px] text-white/40">Your Token</p>
                      </div>
                      <div className="text-right">
                         <p className="text-xl font-bold font-display text-white">08 min</p>
                         <p className="text-[10px] text-white/40">Est. Wait</p>
                      </div>
                   </div>
                   <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "70%" }}
                        transition={{ duration: 2, delay: 1 }}
                        className="h-full bg-brand-purple" 
                      />
                   </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                         <Users size={14} className="text-brand-orange" />
                      </div>
                      <div>
                         <p className="text-xs font-medium">3 Ahead of you</p>
                         <p className="text-[10px] text-white/30">Moving quickly</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="mt-auto pb-4">
                 <div className="w-full h-12 rounded-xl bg-brand-purple flex items-center justify-center font-bold text-sm">
                   View Live Map
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-10 right-0 z-30 p-4 glass rounded-2xl border border-brand-purple/30 glow-purple animate-float"
          >
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-purple/20 flex items-center justify-center">
                   <Clock size={20} className="text-brand-purple" />
                </div>
                <div>
                   <p className="text-sm font-bold">Smart Alerts</p>
                   <p className="text-[10px] text-white/50">Turn starting in 2m</p>
                </div>
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-20 left-0 z-30 p-4 glass rounded-2xl border border-brand-orange/30 glow-orange animate-float"
            style={{ animationDelay: "2s" }}
          >
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center">
                   <Zap size={20} className="text-brand-orange" />
                </div>
                <div>
                   <p className="text-sm font-bold">Instant Sync</p>
                   <p className="text-[10px] text-white/50">Cloud real-time tracking</p>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
