import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  Mail, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  ArrowLeft,
  Smartphone
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../lib/firebase";
import { 
  onAuthStateChanged, 
  updateProfile
} from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import DashboardNavbar from "../components/DashboardNavbar";
import Button from "../components/Button";

export default function CustomerProfile() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate("/");
      } else {
        setEmail(user.email || "");
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setUserName(data.fullName || "");
          setPhone(data.phoneNumber || "");
        }
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleUpdateProfile = async () => {
    const user = auth.currentUser;
    if (!user || !userName) {
      setError("Name is required");
      return;
    }

    if (phone && !phone.match(/^[6-9]\d{9}$/)) {
      setError("Please enter a valid 10-digit Indian mobile number");
      return;
    }

    try {
      setError("");
      setLoading(true);
      await updateProfile(user, { displayName: userName });
      await updateDoc(doc(db, "users", user.uid), {
        fullName: userName,
        phoneNumber: phone
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-brand-purple/30">
      <DashboardNavbar />

      <main className="max-w-4xl mx-auto px-6 py-12">
        <button 
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Dashboard</span>
        </button>

        <header className="mb-12">
          <h1 className="text-5xl font-black font-display italic tracking-tight mb-4">
            Manage <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange animate-gradient-x">Profile</span>
          </h1>
          <p className="text-white/40 text-lg font-light leading-relaxed max-w-xl">
             Customize your identifer and communication channels for real-time queue updates.
          </p>
        </header>

        <div className="grid gap-8">
          
          {/* Status Message */}
          <AnimatePresence>
            {(error || success) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`p-4 rounded-2xl flex items-center gap-3 border shadow-2xl ${
                  error ? "bg-red-500/10 border-red-500/20 text-red-400" : "bg-green-500/10 border-green-500/20 text-green-400"
                }`}
              >
                {error ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                <p className="text-sm font-bold tracking-tight">{error || (success && "Profile synchronized successfully.")}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Basic Info */}
          <section className="glass border border-white/5 rounded-[2.5rem] p-10 space-y-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/5 blur-3xl rounded-full" />
            
            <div className="flex items-center gap-4 border-b border-white/5 pb-6">
               <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                  <User size={24} />
               </div>
               <h2 className="text-2xl font-bold text-white tracking-tight italic font-display">Identity Core</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Full Identity Name</label>
                <div className="relative group/input">
                   <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-brand-purple transition-colors" size={18} />
                   <input 
                     type="text" 
                     value={userName}
                     onChange={(e) => setUserName(e.target.value)}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white focus:bg-white/10 focus:border-brand-purple/50 outline-none transition-all font-light"
                     placeholder="Your name"
                   />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Secure Email Address</label>
                <div className="relative opacity-60">
                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                   <input 
                     type="email" 
                     value={email}
                     disabled
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white/40 cursor-not-allowed font-light"
                   />
                </div>
              </div>

              <div className="space-y-3 md:col-span-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Mobile Transceiver (+91)</label>
                <div className="relative group/input max-w-md">
                   <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 font-bold group-focus-within/input:text-brand-pink transition-colors">+91</div>
                   <Smartphone className="absolute left-[70px] top-1/2 -translate-y-1/2 text-white/10" size={16} />
                   <input 
                     type="text" 
                     value={phone}
                     onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                     placeholder="9876543210"
                     className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-24 pr-6 text-white focus:bg-white/10 focus:border-brand-pink/50 outline-none transition-all font-light tracking-widest"
                   />
                </div>
                <p className="text-[10px] text-white/20 ml-2 italic">Standard carrier rates apply for queue notifications.</p>
              </div>
            </div>

            <div className="flex justify-end pt-4">
               <Button onClick={handleUpdateProfile} loading={loading} className="px-10 py-5 text-sm font-bold tracking-widest uppercase" icon={ChevronRight}>
                  Sync Profile Data
               </Button>
            </div>
          </section>

          {/* Security Note */}
          <div className="p-8 border border-white/5 bg-white/5 rounded-[2.5rem] flex gap-6 items-start">
             <div className="w-10 h-10 rounded-xl bg-orange-400/10 flex items-center justify-center text-orange-400 shrink-0">
                <AlertCircle size={20} />
             </div>
             <div>
                <h4 className="text-sm font-bold text-white mb-2">Data Privacy Protocol</h4>
                <p className="text-xs text-white/30 leading-relaxed font-light">
                   Your contact information is encrypted and used strictly for queue status synchronization. We never share your data with third-party advertising networks.
                </p>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
