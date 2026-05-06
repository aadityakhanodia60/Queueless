import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight, User } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import Button from "./Button";

const menuItems = [
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Solutions", href: "#solutions" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center h-20 items-center px-4 md:px-10 border-b border-white/5 backdrop-blur-md bg-black/20">
      <div className="w-full max-w-7xl flex items-center justify-between relative">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-purple via-brand-pink to-brand-orange flex items-center justify-center transition-transform group-hover:scale-110">
            <span className="text-white font-bold text-lg font-display">Q</span>
          </div>
          <span className="text-xl font-bold font-display tracking-tight uppercase">
            QueueLess
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-white/40 hover:text-white transition-colors tracking-wide"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6">
            {isLoggedIn ? (
              <button 
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 text-sm font-medium text-white/40 hover:text-white transition-colors"
              >
                <User size={16} className="text-brand-purple" />
                Dashboard
              </button>
            ) : (
              <button 
                onClick={() => navigate("/login/customer")}
                className="text-sm font-medium text-white/40 hover:text-white transition-colors"
              >
                Login
              </button>
            )}
            
            <button 
              className="px-6 py-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-pink text-white font-semibold text-sm shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(147,51,234,0.6)] transition-all"
              onClick={() => {
                if (isLoggedIn) navigate("/dashboard");
                else navigate("/get-started");
              }}
            >
              {isLoggedIn ? "Access Dashboard" : "Get Started"}
            </button>
          </div>
          
          {/* Mobile Menu Trigger */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="absolute top-full left-0 right-0 mt-2 md:hidden bg-[#0a0a0a]/95 backdrop-blur-2xl p-8 rounded-2xl border border-white/10 shadow-2xl z-[100]"
            >
              <div className="flex flex-col gap-6">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-bold font-display text-white/90 hover:text-white flex items-center justify-between group"
                  >
                    {item.name}
                    <ChevronRight size={20} className="text-white/20 group-hover:text-white transition-colors" />
                  </a>
                ))}
                <div className="h-px bg-white/10 my-2" />
                <div className="flex flex-col gap-4">
                  {isLoggedIn ? (
                    <button 
                      className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold"
                      onClick={() => {
                        setIsMenuOpen(false);
                        navigate("/dashboard");
                      }}
                    >
                      Dashboard
                    </button>
                  ) : (
                    <button 
                      className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold"
                      onClick={() => {
                        setIsMenuOpen(false);
                        navigate("/login/customer");
                      }}
                    >
                      Login
                    </button>
                  )}
                  
                  <Button 
                    variant="primary" 
                    className="w-full py-4 text-lg" 
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (isLoggedIn) navigate("/dashboard");
                      else navigate("/get-started");
                    }}
                  >
                    {isLoggedIn ? "Go to Dashboard" : "Get Started"}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
