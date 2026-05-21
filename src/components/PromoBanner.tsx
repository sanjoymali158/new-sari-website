/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowRight, Calendar, Star } from "lucide-react";

interface PromoBannerProps {
  onPromoClick: () => void;
}

export default function PromoBanner({ onPromoClick }: PromoBannerProps) {
  return (
    <section id="campaign" className="py-24 bg-[#FAF7F5] border-t border-b border-[#F5E9E2]/70 relative overflow-hidden">
      
      {/* Soft branding background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#D27E72]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-[#E8DCC4]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading - Minimal Luxury Title */}
        <div className="text-center mb-16 select-none">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D27E72]" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#D27E72] block">
              S E A S O N A L &nbsp; C A M P A I G N S
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#D27E72]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-[#2D2A26] tracking-wide font-light leading-tight">
            Curated Atelier Chapters
          </h2>
          <p className="text-xs md:text-sm text-[#6B625B]/90 mt-3 font-light max-w-md mx-auto leading-relaxed">
            Step into our seasonal design capsules. Limited handcrafted slots available for pre-booking.
          </p>
        </div>

        {/* 2-Column Promo Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Banner 1: Royal Heritage Grandeur */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="group relative h-[480px] rounded-3xl overflow-hidden shadow-xl border border-[#F5E9E2] flex flex-col justify-end p-8 md:p-10"
          >
            {/* Background Visual Asset */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
                alt="Royal Heritage Bridal & Festive Gowns"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.5s]"
              />
              {/* Premium color grading filters */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26] via-[#2D2A26]/50 to-transparent" />
              <div className="absolute inset-0 bg-[#2D2A26]/20 backdrop-blur-[0.5px]" />
            </div>

            {/* Campaign details */}
            <div className="relative z-10 space-y-4">
              
              <div className="flex items-center space-x-2 text-[#E8DCC4] text-[9px] font-sans font-semibold uppercase tracking-[0.25em]">
                <span>CHAPTER I</span>
                <span>•</span>
                <span>ROYAL FESTIVE PRE-ORDERS</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-white tracking-wide">
                The Heritage Zardozi
              </h3>

              <p className="text-xs text-[#FFF8F3]/80 font-sans font-light leading-relaxed max-w-md">
                Bespoke pure silk and sheer organzas meticulously stitched over 48 hours by master artisans. Tailored to custom dimensions with gold-gilt threads.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 mt-6">
                
                {/* Micro timing tag */}
                <div className="flex items-center space-x-2 text-[10px] font-mono text-[#E8DCC4]">
                  <Calendar className="w-3.5 h-3.5 text-[#D27E72]" />
                  <span>Closes: June 15</span>
                </div>

                {/* Main Action Call */}
                <button
                  id="promo-one-cta"
                  onClick={onPromoClick}
                  className="px-6 py-2.5 bg-white text-[#2D2A26] hover:bg-[#D27E72] hover:text-white text-[10px] font-sans font-bold uppercase tracking-[0.18em] rounded-full transition-all duration-300 shadow-md active:scale-95 cursor-pointer max-w-max"
                >
                  Acquire Access
                </button>

              </div>

            </div>
          </motion.div>

          {/* Banner 2: Luxury Riviera Resort Co-ords */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            className="group relative h-[480px] rounded-3xl overflow-hidden shadow-xl border border-[#F5E9E2] flex flex-col justify-end p-8 md:p-10"
          >
            {/* Background Visual Asset */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1595959183075-c1d09e37ae1a?q=80&w=800&auto=format&fit=crop"
                alt="Contemporary Organic Linen Co-ords"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.5s]"
              />
              {/* Premium color grading filters */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26] via-[#2D2A26]/40 to-transparent" />
              <div className="absolute inset-0 bg-[#2D2A26]/25 backdrop-blur-[0.5px]" />
            </div>

            {/* Campaign details */}
            <div className="relative z-10 space-y-4">
              
              <div className="flex items-center space-x-2 text-[#E8DCC4] text-[9px] font-sans font-semibold uppercase tracking-[0.25em]">
                <span>CHAPTER II</span>
                <span>•</span>
                <span>RIVIERA RESORT LINE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-white tracking-wide">
                Minimal Organic Silk
              </h3>

              <p className="text-xs text-[#FFF8F3]/80 font-sans font-light leading-relaxed max-w-md">
                Indulge in featherweight Belgian flax linen and handpainted Mulmul sets. Tailored with meticulous care to breathe perfectly from noon till dusk.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 mt-6">
                
                {/* Micro branding tagline */}
                <div className="flex items-center space-x-1.5 text-[10px] font-mono text-[#E8DCC4]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D27E72] animate-pulse" />
                  <span>100% Guaranteed Fit</span>
                </div>

                {/* Main Action Call */}
                <button
                  id="promo-two-cta"
                  onClick={onPromoClick}
                  className="px-6 py-2.5 bg-white text-[#2D2A26] hover:bg-[#D27E72] hover:text-white text-[10px] font-sans font-bold uppercase tracking-[0.18em] rounded-full transition-all duration-300 shadow-md active:scale-95 cursor-pointer max-w-max"
                >
                  Explore Riviera
                </button>

              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
