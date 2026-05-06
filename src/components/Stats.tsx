import { motion } from "motion/react";
import { Globe, Cpu, Zap, ShieldCheck } from "lucide-react";

export default function Stats() {
  return (
    <section className="py-24 px-4 relative z-10 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-brand-purple/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: Sync */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative p-10 glass rounded-[2.5rem] border border-white/5 hover:border-brand-purple/30 transition-all duration-700"
          >
            <div className="mb-8 w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform duration-500">
              <Zap size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4 italic tracking-tight">Hyper-Sync</h3>
            <p className="text-sm text-white/40 leading-relaxed font-light">
              Proprietary state engine ensures sub-50ms synchronization across all connected devices globally.
            </p>
            <div className="mt-8 flex items-center gap-2">
              <div className="h-1 w-12 bg-brand-purple rounded-full" />
              <span className="text-[10px] font-bold text-brand-purple uppercase tracking-[0.2em]">Real-time state</span>
            </div>
          </motion.div>

          {/* Pillar 2: Edge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative p-10 glass rounded-[2.5rem] border border-white/5 hover:border-brand-pink/30 transition-all duration-700 md:mt-8"
          >
             <div className="mb-8 w-14 h-14 rounded-2xl bg-brand-pink/10 flex items-center justify-center text-brand-pink group-hover:scale-110 transition-transform duration-500">
              <Cpu size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4 italic tracking-tight">Edge Core</h3>
            <p className="text-sm text-white/40 leading-relaxed font-light">
              Distributed computation layer minimizes latency by processing logic at the node nearest to the user.
            </p>
            <div className="mt-8 flex items-center gap-2">
              <div className="h-1 w-12 bg-brand-pink rounded-full" />
              <span className="text-[10px] font-bold text-brand-pink uppercase tracking-[0.2em]">Distributed computing</span>
            </div>
          </motion.div>

          {/* Pillar 3: Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative p-10 glass rounded-[2.5rem] border border-white/5 hover:border-brand-orange/30 transition-all duration-700 md:mt-16"
          >
             <div className="mb-8 w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform duration-500">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4 italic tracking-tight">Zero Trust</h3>
            <p className="text-sm text-white/40 leading-relaxed font-light">
              Enterprise-grade encryption for all queue tokens and user identifiers, ensuring absolute data privacy.
            </p>
            <div className="mt-8 flex items-center gap-2">
              <div className="h-1 w-12 bg-brand-orange rounded-full" />
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-[0.2em]">Secure by design</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
