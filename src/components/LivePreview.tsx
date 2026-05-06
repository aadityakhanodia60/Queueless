import { motion } from "motion/react";
import { Users, Clock, ArrowRight } from "lucide-react";

export default function LivePreview() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="glass p-1 rounded-[3rem] border border-white/10 relative overflow-hidden">
          {/* Animated Background Blob */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-orange/10 blur-[120px] rounded-full" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 p-12 md:p-20 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-brand-purple/20 border border-brand-purple/30 rounded-full mb-6"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-purple">
                  Live System View
                </span>
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">
                Your queue is <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange animate-gradient">
                  always in focus.
                </span>
              </h2>
              <p className="text-white/50 text-lg mb-10 max-w-md">
                Experience real-time transparency. Every update, shuffle, and service call is synchronized instantly across all endpoints.
              </p>
              
              <div className="space-y-4">
                 {[
                   "Adaptive wait-time prediction",
                   "Cross-platform state persistence",
                   "Intelligent service rerouting"
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-3 text-white/70">
                      <div className="w-5 h-5 rounded-full bg-brand-pink/20 flex items-center justify-center">
                         <div className="w-1.5 h-1.5 rounded-full bg-brand-pink" />
                      </div>
                      {item}
                   </div>
                 ))}
              </div>
            </div>

            <div className="relative">
              <motion.div 
                initial={{ rotateY: 20, rotateX: 10, scale: 0.9, opacity: 0 }}
                whileInView={{ rotateY: 0, rotateX: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="glass p-8 rounded-[2.5rem] border border-white/20 shadow-2xl relative z-20"
              >
                <div className="flex justify-between items-start mb-12">
                   <div>
                      <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-1">Queue Status</h4>
                      <h3 className="text-2xl font-bold font-display">Citizen Services Center</h3>
                   </div>
                   <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-500 text-[10px] font-bold uppercase tracking-widest">
                      Live
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-12">
                   <div className="p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-brand-purple/50 transition-colors">
                      <p className="text-[10px] text-white/30 uppercase font-bold mb-2">Token Number</p>
                      <p className="text-5xl font-display font-black text-brand-purple glow-purple">#42</p>
                   </div>
                   <div className="p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-brand-orange/50 transition-colors">
                      <p className="text-[10px] text-white/30 uppercase font-bold mb-2">Est. Wait Time</p>
                      <p className="text-5xl font-display font-black text-brand-orange glow-orange">12 <span className="text-xl">min</span></p>
                   </div>
                </div>

                <div className="mb-12">
                   <div className="flex justify-between mb-4">
                      <span className="text-xs font-bold text-white/60 uppercase">Progress</span>
                      <span className="text-xs font-bold text-brand-pink">85% Complete</span>
                   </div>
                   <div className="h-4 w-full bg-white/5 rounded-full p-1 border border-white/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange rounded-full shadow-[0_0_15px_rgba(236,72,153,0.5)]" 
                      />
                   </div>
                </div>

                <div className="flex items-center justify-between p-6 rounded-3xl bg-brand-purple/10 border border-brand-purple/20">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-purple/20 flex items-center justify-center">
                         <Users className="text-brand-purple" />
                      </div>
                      <div>
                         <p className="text-sm font-bold">2 Customers Ahead</p>
                         <p className="text-xs text-white/40">Expected turn in 4 minutes</p>
                      </div>
                   </div>
                   <motion.div
                     animate={{ x: [0, 5, 0] }}
                     transition={{ duration: 2, repeat: Infinity }}
                   >
                     <ArrowRight className="text-brand-purple" />
                   </motion.div>
                </div>
              </motion.div>

              {/* Decorative elements behind the card */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/5 rounded-full z-0" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-white/5 rounded-full z-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
