import React from "react";
import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export default function Button({
  children,
  onClick,
  className = "",
  variant = "primary",
  icon: Icon,
  iconPosition = "right",
  size = "md",
  loading = false,
}: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full overflow-hidden group active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantStyles = {
    primary: "bg-white text-black hover:bg-gray-200 shadow-xl",
    outline: "border border-white/20 text-white hover:bg-white/5 backdrop-blur-md",
    ghost: "text-white/70 hover:text-white hover:bg-white/5",
  };

  return (
    <motion.button
      whileHover={!loading ? { y: -2 } : {}}
      onClick={onClick}
      disabled={loading}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {loading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          />
        )}
        {!loading && Icon && iconPosition === "left" && <Icon size={size === "sm" ? 16 : 20} />}
        {children}
        {!loading && Icon && iconPosition === "right" && <Icon size={size === "sm" ? 16 : 20} className="group-hover:translate-x-1 transition-transform" />}
      </span>
    </motion.button>
  );
}
