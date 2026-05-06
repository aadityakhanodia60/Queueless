import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function CTA() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-bold font-display mb-10 tracking-tight leading-tight">
            Stop Waiting. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange">
              Start Living.
            </span>
          </h2>
          <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed">
            Reclaim your most valuable asset. QueueLess provides the infrastructure for a world where waiting is obsolete. Designed for the speed of modern life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="px-12 py-6 text-xl" onClick={() => {
              if (isLoggedIn) navigate("/dashboard");
              else navigate("/get-started");
            }}>
              {isLoggedIn ? "Go to Dashboard" : "Get Started Now"}
            </Button>
            <button className="text-white/60 hover:text-white font-medium transition-colors">
              Talk to Sales
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 blur-[150px] rounded-full -z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
    </section>
  );
}
