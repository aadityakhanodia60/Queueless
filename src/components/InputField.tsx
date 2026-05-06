import React from "react";
import { LucideIcon } from "lucide-react";

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  icon?: LucideIcon;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function InputField({
  label,
  type = "text",
  placeholder,
  icon: Icon,
  value,
  onChange,
  className = "",
}: InputFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-purple/50 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
        
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-brand-purple transition-colors">
            <Icon size={18} />
          </div>
        )}
        
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full bg-white/5 border border-white/10 rounded-2xl py-4 ${Icon ? 'pl-12' : 'px-6'} pr-6 text-white placeholder:text-white/20 outline-none focus:bg-white/10 focus:border-brand-purple/50 transition-all duration-300 font-medium`}
        />
      </div>
    </div>
  );
}
