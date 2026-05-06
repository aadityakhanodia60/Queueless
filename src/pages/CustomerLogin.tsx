import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, User, Mail, Calendar, ChevronRight, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { 
  signInWithPopup,
  signInAnonymously,
  onAuthStateChanged
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "../lib/firebase";
import Button from "../components/Button";
import InputField from "../components/InputField";
import BirthDatePicker from "../components/BirthDatePicker";

export default function CustomerLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/dashboard");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleRegister = async () => {
    if (!fullName || !email || !dob) {
      setError("Please fill in all fields");
      return;
    }
    
    setLoading(true);
    setError("");

    try {
      // For a "simple" name/email sign in without passwords, 
      // we can use anonymous auth or just rely on the fact that 
      // the user provides their info. 
      // But usually "email" implies a password or link.
      // To keep it "simple" as requested, I'll use anonymous auth 
      // and map the email/name to that profile.
      
      const userCredential = await signInAnonymously(auth);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        fullName,
        email,
        dateOfBirth: dob,
        role: "customer",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      navigate("/dashboard");
    } catch (err: any) {
      console.error("Registration Error:", err);
      setError("Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        // If it's a first time Google sign-in, we might want to ask for DOB, 
        // but for "simplicity", we'll just save what we have.
        await setDoc(userRef, {
          fullName: user.displayName || "Google User",
          email: user.email,
          role: "customer",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }

      navigate("/dashboard");
    } catch (err: any) {
      console.error("Google Sign-In Error:", err);
      if (err.code !== 'auth/popup-closed-by-user') {
        setError("Google Sign-In failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col relative overflow-hidden">
      {/* Background Grid & Orbs */}
      <div className="absolute inset-0 custom-grid opacity-10 pointer-events-none" />
      <div className="absolute top-[-200px] left-[-100px] w-[600px] h-[600px] bg-brand-purple/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-150px] right-[-50px] w-[500px] h-[500px] bg-brand-pink/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Header */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-10 h-20 border-b border-white/5 backdrop-blur-md bg-black/20">
        <Link to="/get-started" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-purple via-brand-pink to-brand-orange rounded flex items-center justify-center font-bold text-lg font-display text-white">Q</div>
          <span className="text-xl font-bold tracking-tight uppercase font-display hidden sm:block text-white">QueueLess</span>
        </div>

        <div className="w-20" /> {/* Spacer */}
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full flex flex-col items-center justify-center px-6 py-12 relative z-10">
        
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="w-full max-w-xl"
        >
          <div className="glass p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

            <div className="relative z-10">
              <header className="mb-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 tracking-tight text-white">
                  Join QueueLess
                </h2>
                <p className="text-white/40 text-lg leading-relaxed font-light">
                  Simple access to virtual queues worldwide.
                </p>
              </header>

              <div className="space-y-6">
                <button 
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-2xl font-bold hover:bg-white/90 transition-all disabled:opacity-50"
                >
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                  Continue with Google
                </button>

                <div className="flex items-center gap-4 py-2">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Or enter details</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                <div className="space-y-4">
                  <InputField 
                    label="Full Name" 
                    placeholder="John Doe" 
                    icon={User} 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />

                  <InputField 
                    label="Email Address" 
                    placeholder="john@example.com" 
                    icon={Mail} 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  
                  <BirthDatePicker 
                    label="Date of Birth" 
                    value={dob}
                    onChange={setDob}
                  />

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-xl border border-red-400/20"
                    >
                      <AlertCircle size={16} />
                      <p className="text-xs font-bold uppercase tracking-widest">{error}</p>
                    </motion.div>
                  )}

                  <Button 
                    onClick={handleRegister} 
                    className="w-full py-5 text-lg"
                    icon={ChevronRight}
                    loading={loading}
                  >
                    {loading ? "Creating Account..." : "Sign Up"}
                  </Button>
                </div>
              </div>

              <footer className="mt-10 text-center">
                 <p className="text-sm text-white/30">
                   By continuing, you agree to our <a href="#" className="text-white/50 hover:text-white underline decoration-brand-purple underline-offset-4 transition-colors">Privacy Policy</a>
                 </p>
              </footer>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

