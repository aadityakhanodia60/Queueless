import React from "react";
import { motion } from "motion/react";
import { Zap, Bell, BarChart3, Layers, Monitor, ShoppingBag } from "lucide-react";

interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
  highlighted?: boolean;
  index: number;
  key?: any;
}

function FeatureCard({ icon: Icon, title, description, highlighted = false, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className={`relative p-8 rounded-[2rem] overflow-hidden transition-all duration-500 group ${
        highlighted 
          ? "bg-gradient-to-br from-brand-purple/20 via-brand-pink/20 to-brand-orange/20 border border-brand-purple/30 md:col-span-2 lg:col-span-1" 
          : "glass border-white/5 hover:border-white/20"
      }`}
    >
      {/* Glow Effect */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 blur-[100px] transition-opacity duration-500 opacity-0 group-hover:opacity-100 ${
        highlighted ? "bg-brand-orange" : "bg-brand-purple"
      }`} />

      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6 ${
        highlighted ? "bg-brand-purple glow-purple" : "bg-white/5 border border-white/10"
      }`}>
        <Icon size={28} className={highlighted ? "text-white" : "text-brand-purple"} />
      </div>

      <h3 className="text-2xl font-bold font-display mb-4 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60">
        {title}
      </h3>
      <p className="text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
        {description}
      </p>

      {/* Decorative lines */}
      <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity">
        <Icon size={80} />
      </div>
    </motion.div>
  );
}

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "Real-Time Queue Updates",
      description: "Live synchronization across all devices. Know your exact position and estimated wait time to the second.",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Automated alerts via SMS, WhatsApp, and Push. We'll tell you exactly when to start heading to your destination.",
      highlighted: true,
    },
    {
      icon: BarChart3,
      title: "Business Analytics",
      description: "Deep insights into customer flow, peak hours, and staff performance. Turn queue data into business growth.",
    },
    {
      icon: Layers,
      title: "Multi-Service Queueing",
      description: "Manage multiple service lines or counters within a single business location with ease.",
    },
    {
        icon: Monitor,
        title: "Digital Signage",
        description: "Cast your queue status to any TV or display in your physical store for added transparency.",
    },
    {
        icon: ShoppingBag,
        title: "Omnichannel Entry",
        description: "Customers can join via QR code, your website, or our app. No more physical kiosks needed.",
    }
  ];

  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-pink font-bold uppercase tracking-[0.3em] text-xs mb-4"
          >
            Core Capabilities
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display tracking-tight"
          >
            Features built for the <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple to-brand-pink">modern world.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard 
              key={idx} 
              index={idx}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              highlighted={feature.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
