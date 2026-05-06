import React from "react";
import { motion } from "motion/react";
import { UserPlus, Smartphone, MapPin } from "lucide-react";

interface StepProps {
  number: string;
  title: string;
  description: string;
  icon: any;
  index: number;
  key?: any;
}

function Step({ number, title, description, icon: Icon, index }: StepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="relative flex flex-col items-center text-center group"
    >
      <div className="mb-8 relative">
        <div className="w-24 h-24 rounded-3xl bg-surface border border-white/10 flex items-center justify-center relative z-10 group-hover:border-brand-purple/50 group-hover:glow-purple transition-all duration-500">
          <Icon size={40} className="text-white/80 group-hover:text-brand-purple transition-colors" />
        </div>
        <div className="absolute -top-4 -left-4 text-6xl font-display font-black text-white/5 select-none transition-colors group-hover:text-brand-pink/10">
          {number}
        </div>
        
        {/* Animated outer ring */}
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
           className="absolute inset-0 w-24 h-24 border border-dashed border-brand-purple/20 rounded-3xl scale-125"
        />
      </div>

      <h3 className="text-2xl font-bold font-display mb-4">{title}</h3>
      <p className="text-white/50 max-w-xs">{description}</p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Join Queue",
      description: "Scan a QR code or join via our app from anywhere. No need to stand in a physical line.",
      icon: UserPlus,
    },
    {
      number: "02",
      title: "Track Live Position",
      description: "Watch your position move in real-time. We'll give you accurate ETA updates automatically.",
      icon: Smartphone,
    },
    {
      number: "03",
      title: "Arrive On Time",
      description: "Receive a notification when it's your turn. Just show your digital token and get served.",
      icon: MapPin,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto items-center">
        <div className="text-center mb-24">
           <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight">
             Experience the <span className="text-brand-orange">Flow.</span>
           </h2>
           <p className="text-white/40 mt-4 max-w-lg mx-auto">
             Simplify your customer journey with our intuitive three-step virtual queuing process.
           </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-20">
          {/* Connecting Lines for Desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-0" />
          
          {steps.map((step, idx) => (
            <Step 
              key={idx} 
              index={idx}
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
