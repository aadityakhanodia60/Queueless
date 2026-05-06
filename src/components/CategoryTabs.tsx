import React from "react";
import { motion } from "motion/react";
import { 
  Stethoscope, 
  Building2, 
  Utensils, 
  Scissors, 
  Gavel, 
  Sparkles 
} from "lucide-react";

const categories = [
  { id: "all", label: "All Services", icon: Sparkles },
  { id: "healthcare", label: "Healthcare", icon: Stethoscope },
  { id: "banking", label: "Banking", icon: Building2 },
  { id: "food", label: "Restaurants", icon: Utensils },
  { id: "salon", label: "Salons", icon: Scissors },
  { id: "government", label: "Government", icon: Gavel },
];

interface CategoryTabsProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function CategoryTabs({ activeTab, onTabChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide">
      {categories.map((cat) => {
        const isActive = activeTab === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onTabChange(cat.id)}
            className="relative flex items-center gap-3 px-6 py-4 rounded-2xl whitespace-nowrap group transition-all"
          >
            {/* Active Background */}
            {isActive && (
              <motion.div 
                layoutId="activeTab"
                className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-pink rounded-2xl glow-purple"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            
            {/* Inactive Border/Hover */}
            {!isActive && (
              <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:bg-white/5 group-hover:border-white/20 transition-all" />
            )}

            <div className="relative z-10 flex items-center gap-3">
              <cat.icon size={20} className={isActive ? "text-white" : "text-white/40 group-hover:text-white/70 transition-colors"} />
              <span className={`text-sm font-bold tracking-tight ${isActive ? "text-white" : "text-white/40 group-hover:text-white/70 transition-colors"}`}>
                {cat.label}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
