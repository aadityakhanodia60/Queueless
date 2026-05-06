import { motion } from "motion/react";
import { User, Building2, ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";

interface RoleCardProps {
  title: string;
  description: string;
  icon: any;
  gradient: string;
  glow: string;
  onClick?: () => void;
}

function RoleCard({ title, description, icon: Icon, gradient, glow, onClick }: RoleCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={onClick}
      className={`group relative p-8 md:p-12 glass rounded-[3rem] border border-white/5 hover:border-white/20 transition-all duration-500 cursor-pointer overflow-hidden h-full flex flex-col`}
    >
      {/* Background Glow */}
      <div className={`absolute -top-24 -right-24 w-64 h-64 blur-[120px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${glow}`} />

      <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-10 transition-transform group-hover:scale-110 group-hover:rotate-6 ${gradient} glow-purple overflow-hidden relative`}>
        <div className="absolute inset-0 bg-white/20 animate-pulse" />
        <Icon size={40} className="text-white relative z-10" />
      </div>

      <h3 className="text-4xl font-bold font-display mb-6 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60">
        {title}
      </h3>
      <p className="text-xl text-white/40 mb-12 leading-relaxed group-hover:text-white/60 transition-colors">
        {description}
      </p>

      <div className="mt-auto flex items-center gap-4 text-white/60 group-hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">
        <span>Select Identity</span>
        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
      </div>

      {/* Decorative Corner */}
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 mask-image-[radial-gradient(circle_at_bottom_right,black,transparent)] opacity-20" />
    </motion.div>
  );
}

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col p-6 overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 custom-grid opacity-10 pointer-events-none" />
      
      {/* Header */}
      <header className="max-w-7xl mx-auto w-full flex justify-between items-center py-8 relative z-10">
        <Link to="/" className="flex items-center gap-4 text-white/50 hover:text-white transition-colors group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold uppercase tracking-widest text-xs">Back to Home</span>
        </Link>
        <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="text-white font-bold text-lg font-display">Q</span>
            </div>
            <span className="text-xl font-bold font-display tracking-tight hidden sm:block">QueueLess</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full flex flex-col justify-center items-center py-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tighter mb-6">
            Help us <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange">tailor your experience.</span>
          </h1>
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light">
            Whether you're looking to skip a line or manage a crowd, we've built the perfect platform for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <RoleCard 
              title="Customer"
              description="Join queues virtually from anywhere and track live updates while you go about your day."
              icon={User}
              gradient="bg-gradient-to-br from-brand-purple to-brand-pink"
              glow="bg-brand-purple"
              onClick={() => navigate("/login/customer")}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <RoleCard 
              title="Business"
              description="Manage multiple queues, track staff efficiency, and provide a premium waiting experience."
              icon={Building2}
              gradient="bg-gradient-to-br from-brand-orange to-brand-pink"
              glow="bg-brand-orange"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-white/30 text-sm mb-6 uppercase tracking-widest font-bold">Already have an account?</p>
          <Button variant="outline" size="md">
            Sign In to Dashboard
          </Button>
        </motion.div>
      </main>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-purple/5 blur-[150px] -z-0" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-pink/5 blur-[150px] -z-0" />
    </div>
  );
}
