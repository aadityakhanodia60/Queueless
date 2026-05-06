import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, Check } from "lucide-react";
import { countries, Country } from "../constants/countries";

interface CountrySelectorProps {
  selectedCountry: Country;
  onSelect: (country: Country) => void;
}

export default function CountrySelector({ selectedCountry, onSelect }: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCountries = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.dial_code.includes(search) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-28 h-full glass bg-white/5 border border-white/10 rounded-2xl px-4 py-4 font-medium text-white/80 flex items-center justify-between hover:bg-white/10 transition-all outline-none focus:border-brand-purple/50"
      >
        <span>{selectedCountry.dial_code}</span>
        <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-0 mt-2 w-72 bg-[#0f0f0f] border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-[100] overflow-hidden"
          >
            <div className="p-4 border-b border-white/20 bg-white/[0.04]">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-purple mb-2 block ml-1">Search Country</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-purple" size={16} />
                <input
                  autoFocus
                  type="text"
                  placeholder="e.g. India or +91"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-white/20 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/20 transition-all font-medium"
                />
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto custom-scrollbar">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => {
                      onSelect(country);
                      setIsOpen(false);
                      setSearch("");
                    }}
                    className={`w-full flex items-center justify-between px-5 py-4 text-sm hover:bg-brand-purple/10 transition-colors border-b border-white/[0.02] last:border-0 ${
                      selectedCountry.code === country.code ? "bg-brand-purple/20 text-white font-bold" : "text-white/70"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-brand-purple font-mono w-12 text-sm font-bold">{country.dial_code}</span>
                      <span className="truncate max-w-[140px]">{country.name}</span>
                    </div>
                    {selectedCountry.code === country.code && <Check size={16} className="text-brand-purple" />}
                  </button>
                ))
              ) : (
                <div className="p-10 text-center text-sm text-white/20">
                  <p>No countries found</p>
                  <p className="text-[10px] mt-2 border border-white/5 inline-block px-2 py-1 rounded">Try searching by code</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
