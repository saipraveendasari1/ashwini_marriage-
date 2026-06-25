import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Gift } from 'lucide-react';
import VenkateswaraNamalu from './components/VenkateswaraNamalu';
import CouplePhoto from './components/CouplePhoto';
import WeddingDetailsCard from './components/WeddingDetailsCard';
import TemplateGrid from './components/TemplateGrid';
import { WeddingDetails, TemplateLink } from './types';

const weddingDetails: WeddingDetails = {
  occasion: "Wedding Invitation",
  hostedBy: "Sri Chekuri Venkata Narayana Raju & Smt. Satyavathi",
  bride: {
    name: "Chi. La. Sou. Ashwini",
    parents: "Elder daughter of Sri Chekuri Krishnamurthy Raju & Smt. Lakshmi",
  },
  groom: {
    name: "Chi. Rajan Raju (Prudhvi Varma)",
    parents: "Only Son of Sri Chekuri Maheswara Raju & Smt. Krishnaveni (of Addam, Kasimkota Mandal, Anakapalli Dist.)",
  },
  date: "Sunday, June 28, 2026",
  sumuhurtham: "Night 02:08 hrs (Early hours of Monday)",
  auspiciousDetails: "Mula Nakshatrayuktha, Mesha Lagnam",
  dinnerTime: "Sunday, June 28, 2026, from 7:00 p.m. onwards",
  venue: "Sobha Square, Near D-Mart, Srinagar, Gajuwaka, Visakhapatnam",
  bestWishesFrom: "Praveen & Nithya",
};

const templateLinks: TemplateLink[] = [
  {
    id: 1,
    name: "Template 1",
    url: "https://venkatesh-moments.preview.emergentagent.com/",
    description: "Venkatesh Moments - A stunning layout capturing timeless traditional moments.",
  },
  {
    id: 2,
    name: "Template 2",
    url: "https://engagement-glow-2.preview.emergentagent.com/",
    description: "Engagement Glow - A radiant theme highlighting the ring ceremony & engagement.",
  },
  {
    id: 3,
    name: "Template 3",
    url: "https://mandap-couple-shoot.preview.emergentagent.com/",
    description: "Mandap Shoot - A gorgeous showcase of couple shoots & mandap ceremony aesthetics.",
  },
  {
    id: 4,
    name: "Template 4",
    url: "https://ashwini-gilt.vercel.app/",
    description: "Wedding Celebrations - A beautiful, complete gallery capturing the auspicious wedding ceremony.",
  },
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // 5 seconds intro animation timer
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {showIntro ? (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="min-h-screen sophisticated-bg flex flex-col items-center justify-center relative overflow-hidden selection:bg-[#c5a059] selection:text-stone-950"
          id="intro-screen"
        >
          {/* Ambient red/black glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1d1111] via-[#0f0a0a] to-[#0f0a0a] pointer-events-none opacity-90" />
          
          {/* Traditional Borders */}
          <div className="absolute inset-4 border border-[#c5a059]/10 rounded-3xl pointer-events-none hidden md:block" />
          <div className="absolute inset-6 border border-[#c5a059]/5 rounded-2xl pointer-events-none hidden md:block" />

          {/* Centered Divine Namalu symbols with entry animation */}
          <div className="relative z-10 w-full max-w-2xl px-6 flex flex-col items-center justify-center">
            
            {/* Swamy Swarna Kalasa Callout */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-[#c5a059] text-[9px] uppercase tracking-[0.3em] font-mono mb-8"
              id="intro-swamy-callout"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059] animate-pulse" />
              <span>Sri Venkateswara Swamy Prasanna</span>
            </motion.div>

            {/* Venkateswara Namalu Animated SVG */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
              className="w-full flex justify-center"
              id="intro-namalu-wrap"
            >
              <VenkateswaraNamalu className="w-full max-w-xl opacity-100" />
            </motion.div>

            {/* Couple names greeting & loading progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="text-center mt-10"
              id="intro-couple-heading"
            >
              <p className="font-serif italic text-2xl md:text-3xl text-[#f5f2ed] tracking-wide font-light">
                Ashwini <span className="font-sans text-[#c5a059] mx-2 text-xl md:text-2xl font-normal">&</span> Rajan Raju
              </p>
              <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#c5a059] mt-3 font-semibold">
                Divine Wedding Invitation
              </p>
              
              {/* Soft elegant progress indicator in gold to keep the user engaged */}
              <div className="w-48 h-[1px] bg-stone-900/80 mx-auto mt-8 relative overflow-hidden rounded-full border border-stone-800/30">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 4.2, ease: "linear" }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="min-h-screen sophisticated-bg text-[#f5f2ed] flex flex-col justify-between overflow-x-hidden relative selection:bg-[#c5a059] selection:text-stone-950"
          id="invitation-app"
        >
          {/* Decorative Traditional Border Frame */}
          <div className="fixed inset-4 border border-[#c5a059]/10 rounded-3xl pointer-events-none z-50 hidden md:block" />
          <div className="fixed inset-6 border border-[#c5a059]/5 rounded-2xl pointer-events-none z-50 hidden md:block" />

          {/* Background Ambience / Mandala / Grid Patterns */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1d1111] via-[#0f0a0a] to-[#0f0a0a] pointer-events-none opacity-90" />
          
          <main className="flex-grow py-12 px-4 relative z-10">
            
            {/* Top Header - Venkateswara Namalu Background Symbol */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="w-full flex flex-col items-center justify-center text-center mb-10"
              id="namalu-header"
            >
              {/* Subtle invitation callout */}
              <div className="flex items-center gap-1.5 px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-[#c5a059] text-[9px] uppercase tracking-[0.25em] font-mono mb-4">
                <Sparkles className="w-3 h-3 text-[#c5a059] animate-pulse" />
                <span>Sri Venkateswara Swamy Prasanna</span>
              </div>

              {/* Venkateswara Namalu SVG background decoration */}
              <VenkateswaraNamalu className="w-full max-w-2xl px-6 opacity-95" />
            </motion.div>

            {/* The Bride & Groom Photo (placed prominently above their names and details) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex flex-col items-center justify-center mb-8 relative"
              id="couple-photo-section"
            >
              <CouplePhoto />
            </motion.div>

            {/* Bride & Groom names right below the photo */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-center mb-12"
              id="couple-names-header"
            >
              <h1 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#f5f2ed] drop-shadow-[0_2px_15px_rgba(197,160,89,0.3)]">
                {weddingDetails.bride.name}
              </h1>
              
              <div className="flex items-center justify-center gap-4 my-4">
                <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#c5a059]" />
                <span className="font-serif text-2xl italic text-[#c5a059] font-light">&</span>
                <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#c5a059]" />
              </div>

              <h1 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#f5f2ed] drop-shadow-[0_2px_15px_rgba(197,160,89,0.3)]">
                {weddingDetails.groom.name}
              </h1>
              
              <p className="text-[#c5a059] text-[10px] uppercase tracking-[0.3em] mt-5 font-mono">
                Are tying the knot on June 28, 2026
              </p>
            </motion.div>

            {/* Wedding Details Card (Hosted by, timings, venue, parents info) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              id="details-card-container"
            >
              <WeddingDetailsCard details={weddingDetails} />
            </motion.div>

            {/* 4 Template Sides Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              id="template-grid-container"
            >
              <TemplateGrid links={templateLinks} />
            </motion.div>

            {/* Best Wishes Ending Sign-off */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="text-center mt-12 mb-8 relative z-10"
              id="best-wishes-footer"
            >
              <div className="inline-flex flex-col items-center justify-center p-6 bg-[#1a0f0f]/80 border border-[#c5a059]/30 rounded-2xl max-w-sm w-full mx-auto shadow-xl backdrop-blur-sm">
                <Gift className="w-5 h-5 text-[#c5a059] mb-2" />
                <span className="text-[9px] uppercase font-mono text-[#c5a059] tracking-[0.2em] block mb-1">
                  With Best Wishes From
                </span>
                <p className="font-serif text-xl text-[#f5f2ed] font-medium tracking-wide">
                  {weddingDetails.bestWishesFrom}
                </p>
                <div className="flex gap-1 mt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]/40" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]/40" />
                </div>
              </div>
            </motion.div>

          </main>

          {/* Simple Footer Credit */}
          <footer className="w-full text-center py-6 border-t border-stone-900/60 bg-[#0f0a0a]/90 relative z-10 text-[11px] text-stone-500 font-sans">
            <p>© 2026 Ashwini & Rajan Raju Wedding. All Rights Reserved.</p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
