import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import LivePreview from "../components/LivePreview";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <LivePreview />
        <CTA />

        {/* Bottom Status Bar - Integrated into page flow */}
        <div className="w-full max-w-7xl mx-auto py-12 px-4 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/5 bg-[#050505]">
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/5 flex items-center gap-2">
              <span className="text-[10px] uppercase text-gray-500">Feature</span>
              <span className="text-xs font-bold italic tracking-tighter">Smart Notifications</span>
            </div>
            <div className="px-4 py-2 bg-brand-purple/10 rounded-lg border border-brand-purple/20 flex items-center gap-2">
              <span className="text-[10px] uppercase text-brand-purple">Highlight</span>
              <span className="text-xs font-bold italic tracking-tighter">Live Analytics</span>
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/5 flex items-center gap-2">
              <span className="text-[10px] uppercase text-gray-500">Tech</span>
              <span className="text-xs font-bold italic tracking-tighter">End-to-End Encryption</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-widest text-center">
            Queueing for the modern world
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
