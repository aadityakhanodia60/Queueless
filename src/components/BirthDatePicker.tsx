import React, { useState, useEffect } from "react";
import { Calendar, ChevronDown } from "lucide-react";

interface BirthDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  label: string;
}

export default function BirthDatePicker({ value, onChange, label }: BirthDatePickerProps) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    if (value) {
      const [vYear, vMonth, vDay] = value.split("-");
      setYear(vYear || "");
      setMonth(vMonth || "");
      setDay(vDay || "");
    }
  }, [value]);

  const handleUpdate = (d: string, m: string, y: string) => {
    if (d && m && y) {
      onChange(`${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`);
    } else {
      onChange("");
    }
  };

  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  const months = [
    { name: "Jan", value: "01" },
    { name: "Feb", value: "02" },
    { name: "Mar", value: "03" },
    { name: "Apr", value: "04" },
    { name: "May", value: "05" },
    { name: "Jun", value: "06" },
    { name: "Jul", value: "07" },
    { name: "Aug", value: "08" },
    { name: "Sep", value: "09" },
    { name: "Oct", value: "10" },
    { name: "Nov", value: "11" },
    { name: "Dec", value: "12" },
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => (currentYear - i).toString());

  const selectStyles = "appearance-none w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-white outline-none focus:bg-white/10 focus:border-brand-purple/50 transition-all font-medium cursor-pointer";

  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-1 font-display">
        {label}
      </label>
      
      <div className="flex gap-3">
        {/* Month */}
        <div className="relative flex-1 group">
          <select
            value={month}
            onChange={(e) => {
              setMonth(e.target.value);
              handleUpdate(day, e.target.value, year);
            }}
            className={selectStyles}
          >
            <option value="" disabled className="bg-[#0a0a0a]">Month</option>
            {months.map((m) => (
              <option key={m.value} value={m.value} className="bg-[#0a0a0a]">
                {m.name}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-focus-within:text-brand-purple transition-colors">
            <ChevronDown size={14} />
          </div>
        </div>

        {/* Day */}
        <div className="relative w-24 group">
          <select
            value={day}
            onChange={(e) => {
              setDay(e.target.value);
              handleUpdate(e.target.value, month, year);
            }}
            className={selectStyles}
          >
            <option value="" disabled className="bg-[#0a0a0a]">Day</option>
            {days.map((d) => (
              <option key={d} value={d} className="bg-[#0a0a0a]">
                {d}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-focus-within:text-brand-purple transition-colors">
             <ChevronDown size={14} />
          </div>
        </div>

        {/* Year */}
        <div className="relative w-32 group">
          <select
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              handleUpdate(day, month, e.target.value);
            }}
            className={selectStyles}
          >
            <option value="" disabled className="bg-[#0a0a0a]">Year</option>
            {years.map((y) => (
              <option key={y} value={y} className="bg-[#0a0a0a]">
                {y}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-focus-within:text-brand-purple transition-colors">
             <ChevronDown size={14} />
          </div>
        </div>
      </div>
    </div>
  );
}
