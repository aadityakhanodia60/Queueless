import React from "react";
import { motion } from "motion/react";
import { Users, Clock, Star, MapPin, ChevronRight } from "lucide-react";
import Button from "./Button";

interface BusinessCardProps {
  name: string;
  type: string;
  waiting: number;
  waitTime: number;
  rating: number;
  image: string;
  onJoin: () => void;
}

export default function BusinessCard({ 
  name, 
  type, 
  waiting, 
  waitTime, 
  rating, 
  image, 
  onJoin 
}: BusinessCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] overflow-hidden glass transition-all duration-500 hover:border-brand-purple/30 shadow-2xl"
    >
      {/* Glow Effect */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Image Header */}
      <div className="h-48 relative overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />
        
        {/* Live Indicator */}
        <div className="absolute top-4 left-4 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse glow-green" />
          <span className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Live Status</span>
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 bg-brand-orange/20 backdrop-blur-md border border-brand-orange/30 px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Star size={12} className="text-brand-orange fill-brand-orange" />
          <span className="text-xs font-bold text-brand-orange">{rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 relative z-10">
        <div className="mb-6">
          <p className="text-[10px] font-bold text-brand-purple uppercase tracking-[0.2em] mb-2 font-display italic">
            {type}
          </p>
          <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-brand-purple transition-colors">
            {name}
          </h3>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
            <div className="flex items-center gap-2 text-white/30">
              <Users size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Waiting</span>
            </div>
            <p className="text-xl font-bold text-white">{waiting} <span className="text-xs text-white/40 font-normal">Active</span></p>
          </div>
          
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
            <div className="flex items-center gap-2 text-white/30">
              <Clock size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Wait Time</span>
            </div>
            <p className="text-xl font-bold text-white">{waitTime} <span className="text-xs text-white/40 font-normal">min</span></p>
          </div>
        </div>

        {/* Queue Progress Preview */}
        <div className="h-1.5 w-full bg-white/5 border border-white/5 rounded-full mb-8 overflow-hidden">
           <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: "65%" }}
             className="h-full bg-gradient-to-r from-brand-purple to-brand-pink glow-purple"
           />
        </div>

        <Button 
          onClick={onJoin} 
          className="w-full py-4 text-sm font-bold tracking-widest uppercase"
          icon={ChevronRight}
        >
          Join Virtual Queue
        </Button>
      </div>
    </motion.div>
  );
}
