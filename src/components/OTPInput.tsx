import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button from "./Button";

interface OTPInputProps {
  onVerify?: (otp: string) => void;
}

export default function OTPInput({ onVerify }: OTPInputProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    if (newOtp.every(val => val !== "")) {
      onVerify?.(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-1">
          Verification Code
        </label>
        <div className="flex gap-2 sm:gap-3">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              id={`otp-${idx}`}
              type="text"
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-full h-14 bg-white/5 border border-white/10 rounded-xl text-center text-xl font-bold text-white outline-none focus:border-brand-purple/50 focus:bg-white/10 transition-all"
              maxLength={1}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-1">
        <div className="text-xs text-white/40 font-medium">
          {timer > 0 ? (
            <span>Resend in <span className="text-white font-bold">{timer}s</span></span>
          ) : (
            <span className="text-white font-bold">Ready to resend</span>
          )}
        </div>
        <button
          disabled={!canResend}
          onClick={() => {
            setTimer(30);
            setCanResend(false);
          }}
          className={`text-xs font-bold uppercase tracking-widest ${canResend ? 'text-brand-purple hover:text-brand-pink' : 'text-white/20 cursor-not-allowed'} transition-colors`}
        >
          Resend OTP
        </button>
      </div>
    </motion.div>
  );
}
