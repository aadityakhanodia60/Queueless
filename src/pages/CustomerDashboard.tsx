import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import DashboardNavbar from "../components/DashboardNavbar";
import CategoryTabs from "../components/CategoryTabs";
import BusinessCard from "../components/BusinessCard";
import LiveQueuePanel from "../components/LiveQueuePanel";
import QueueModal from "../components/QueueModal";
import { auth, db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { Clock } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const MOCK_BUSINESSES: any[] = [];

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [userName, setUserName] = useState("");
  const [selectedBusiness, setSelectedBusiness] = useState<typeof MOCK_BUSINESSES[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeQueue, setActiveQueue] = useState<{
    businessName: string;
    token: string;
    position: number;
    waitTime: number;
  } | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/");
      } else {
        const fetchUserData = async () => {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setUserName(userDoc.data().fullName);
          } else {
            setUserName(user.displayName || "Explorer");
          }
        };
        fetchUserData();
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const filteredBusinesses = MOCK_BUSINESSES.filter(b => 
    activeTab === "all" || b.category === activeTab
  );

  const handleJoinQueue = (business: typeof MOCK_BUSINESSES[0]) => {
    setSelectedBusiness(business);
    setIsModalOpen(true);
  };

  const handleConfirmJoin = () => {
    if (selectedBusiness) {
      setActiveQueue({
        businessName: selectedBusiness.name,
        token: Math.floor(100 + Math.random() * 900).toString(),
        position: selectedBusiness.waiting + 1,
        waitTime: selectedBusiness.waitTime
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-brand-purple/30">
      <DashboardNavbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Content Area */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Header Area */}
            <header className="relative py-10">
               <div className="absolute top-0 left-0 w-32 h-1 bg-gradient-to-r from-brand-purple to-transparent rounded-full opacity-50" />
               <motion.div
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
               >
                 <h1 className="text-5xl font-black font-display tracking-tight mb-4">
                   Welcome Back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange animate-gradient-x">{userName || "User"}</span> 👋
                 </h1>
                 <p className="text-white/40 text-lg leading-relaxed font-light max-w-xl italic">
                   "Your time is precious. QueueLess identifies the most efficient paths so you can focus on what matters."
                 </p>
               </motion.div>
            </header>

            {/* Filters */}
            <section>
              <h2 className="text-xs font-bold text-white/20 uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
                Explore Services
                <div className="flex-1 h-px bg-white/5" />
              </h2>
              <CategoryTabs activeTab={activeTab} onTabChange={setActiveTab} />
            </section>

            {/* Business Grid */}
            <section className="min-h-[400px] flex flex-col items-center justify-center relative">
              <AnimatePresence mode="popLayout">
                {filteredBusinesses.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-8 w-full">
                    {filteredBusinesses.map((business, idx) => (
                      <motion.div
                        key={business.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <BusinessCard 
                          {...business} 
                          onJoin={() => handleJoinQueue(business)} 
                        />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-8 py-20"
                  >
                    <div className="relative inline-block">
                      <div className="absolute inset-0 bg-brand-purple/20 blur-3xl rounded-full" />
                      <div className="relative w-24 h-24 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-white/10 mx-auto">
                        <Clock size={48} />
                      </div>
                    </div>
                    
                    <div className="max-w-md mx-auto space-y-4">
                      <h3 className="text-3xl font-bold font-display italic tracking-tight text-white">
                        Service Sync Pending
                      </h3>
                      <p className="text-white/40 leading-relaxed font-light">
                        No businesses have registered in your region yet. <br />
                        We're currently expanding our network across all city sectors.
                      </p>
                    </div>

                    <div className="p-1 px-4 rounded-full border border-white/5 bg-white/5 inline-flex items-center gap-3">
                      <span className="w-2 h-2 bg-brand-purple rounded-full animate-pulse glow-purple" />
                      <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Network Expansion in progress</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>

          {/* Side Panel */}
          <aside className="lg:col-span-4">
             <div className="lg:sticky lg:top-28 space-y-8">
                <LiveQueuePanel 
                  activeQueue={activeQueue} 
                  onLeave={() => setActiveQueue(null)} 
                />

                {/* Notifications Preview */}
                <div className="p-8 glass rounded-[2.5rem] border border-white/5 space-y-6">
                   <h4 className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] flex items-center justify-between">
                     Recent Activity
                     <span className="w-2 h-2 bg-brand-purple rounded-full glow-purple"></span>
                   </h4>
                   
                   {[1, 2].map(i => (
                     <div key={i} className="flex gap-4 group cursor-pointer">
                        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-brand-purple group-hover:border-brand-purple/30 transition-all">
                           <Clock size={20} />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-white mb-1 group-hover:text-brand-purple transition-colors">Joined City General</p>
                           <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">2 Days Ago</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </aside>

        </div>
      </main>

      <QueueModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        business={selectedBusiness ? { name: selectedBusiness.name, type: selectedBusiness.type } : null}
        onConfirm={handleConfirmJoin}
      />
    </div>
  );
}
