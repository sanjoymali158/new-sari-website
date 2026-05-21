/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#FAF7F5] pt-2"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* The Premium Campaign Banner Block - taller and vertical-focused on mobile for lookbook-app look */}
        <div className="relative w-full h-[520px] sm:h-auto sm:aspect-[16/9] md:aspect-[21/9] rounded-[36px] overflow-hidden shadow-2xl border border-[#F5E9E2]">
          
          {/* Main high fashion generated model image */}
          <img
            src="/src/assets/images/saash_luxe_festive_banner_1779362357280.png"
            alt="SAASH LUXE Republic Day Sale Campaign"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center sm:object-center scale-[1.01] transition-transform duration-700"
          />

          {/* Super modern color-balancing gradient filters for high contrast typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A]/95 via-black/25 to-black/35" />
          <div className="absolute inset-0 bg-[#2D2A26]/10 backdrop-blur-[0.5px]" />

          {/* Sparkles, stamps & decorative line art accents */}
          <div className="absolute top-6 left-6 text-white/40 text-[10px] uppercase tracking-[0.3em] font-sans font-light hidden sm:block">
            S a a s h &nbsp; L u x e
          </div>
          
          <div className="absolute top-6 right-6 text-white/40 text-[10px] uppercase tracking-[0.3em] font-sans font-light hidden sm:block">
            E s t . &nbsp; 2 0 2 6
          </div>

          {/* Content Overlays - Matches the screenshot format */}
          <div className="absolute inset-0 flex flex-col justify-end items-center pb-8 sm:pb-12 text-center px-6">
            
            {/* Sparkle details floating */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="space-y-4 max-w-xl"
            >
              <div className="flex items-center justify-center space-x-2 text-[#C6A664] mb-1">
                <span className="text-xs select-none animate-pulse">✦</span>
                <span className="text-[8px] sm:text-[10px] font-sans font-semibold tracking-[0.35em] uppercase text-[#FAF7F5]">
                  ATELIER CELEBRATION SLOTS DISPATCHED
                </span>
                <span className="text-xs select-none animate-pulse">✦</span>
              </div>

              {/* Huge Serif display title */}
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-serif text-[#FFFBF8] font-light tracking-wide leading-tight drop-shadow-md">
                Republic Day Sale
              </h1>

              {/* Subtitle promotional item */}
              <p className="text-sm sm:text-base md:text-xl font-sans text-[#FFFBF8]/95 font-light tracking-[0.08em] drop-shadow-sm lowercase first-letter:uppercase">
                30% OFF on all our products
              </p>
            </motion.div>

            {/* Interactive double CTA buttons - polished so they look premium and organized on both desktop and mobile */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 w-full max-w-md">
              
              {/* Primary Shop Now pill */}
              <button
                id="hero-shop-now-primary"
                onClick={onShopClick}
                className="group w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-3.5 bg-[#D27E72] hover:bg-[#2D2A26] text-[#FFFBF8] text-[10px] font-sans font-bold uppercase tracking-[0.2em] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-95"
              >
                <span>SHOP SIGNATURES</span>
                <span className="text-xs font-light tracking-none group-hover:translate-x-1 transition-transform">»</span>
              </button>

              {/* Secondary Lookbook link */}
              <button
                id="hero-explore-lookbook"
                onClick={() => {
                  const el = document.getElementById("premium-categories-showcase");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="group w-full sm:w-auto flex items-center justify-center space-x-3 px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[10px] font-sans font-semibold uppercase tracking-[0.2em] rounded-full backdrop-blur-md transition-all duration-300 cursor-pointer active:scale-95"
              >
                <span>EXPLORE CHANNELS</span>
                <span className="text-xs font-light tracking-none group-hover:translate-y-0.5 transition-transform">↓</span>
              </button>

            </div>

          </div>

          {/* Dotted loops / visual overlay elements details */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-2 text-[#FFFBF8]/50 text-[10px] tracking-[0.15em] font-sans">
            <span className="animate-bounce">↓</span>
            <span>SCROLL TO CHOOSE FABRICS</span>
            <span className="animate-bounce">↓</span>
          </div>

        </div>

      </div>
    </section>
  );
}
