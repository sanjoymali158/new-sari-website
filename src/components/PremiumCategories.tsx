/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowUpRight } from "lucide-react";

interface PremiumCategoriesProps {
  onCategorySelect: (category: string) => void;
  activeCategory?: string;
}

export default function PremiumCategories({
  onCategorySelect,
  activeCategory,
}: PremiumCategoriesProps) {
  const categoriesList = [
    {
      id: "suits",
      title: "Suit Set",
      subtitle: "The Heritage Zardozi",
      description: "Intricately mended gold gilt embroideries",
      image: "/src/assets/images/festive_dress_gold_1779361614098.png",
      tag: "ROYAL ATELIER",
    },
    {
      id: "co-ords",
      title: "Co-ord Set",
      subtitle: "Minimalist Linens",
      description: "Crisp tailored structured coordinates",
      image: "/src/assets/images/ethnic_coord_beige_1779361597602.png",
      tag: "CONTEMPORARY DUALS",
    },
    {
      id: "sharara",
      title: "Sharara Set",
      subtitle: "Flared Masterpieces",
      description: "Cascading tiers in featherlight Mulmul silk",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
      tag: "BOUTIQUE FLARES",
    },
    {
      id: "palazzo",
      title: "Palazzo Set",
      subtitle: "Sculptured Drapes",
      description: "Relaxed linen slub sets with flowing posture",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      tag: "EARTHEN MINIMALISM",
    },
  ];

  return (
    <section
      id="premium-categories-showcase"
      className="py-24 bg-[#FAF7F5] border-t border-b border-[#F5E9E2]/70 relative overflow-hidden"
    >
      {/* Absolute Ambient Background Globs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#C6A664]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-[#D27E72]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Luxury Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 select-none animate-fadeIn">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C6A664] animate-pulse" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.4em] text-[#C6A664] block">
              D E S I G N &nbsp; C H A P T E R S
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#C6A664] animate-pulse" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif text-[#2D2A26] tracking-wide font-light leading-tight">
            Shop by Category
          </h2>
          <div className="flex items-center justify-center space-x-3 my-5">
            <div className="w-12 h-[1px] bg-[#C6A664]/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#D27E72]" />
            <div className="w-12 h-[1px] bg-[#C6A664]/50" />
          </div>
          <p className="text-xs md:text-sm text-[#6B625B] font-light max-w-md mx-auto leading-relaxed">
            Choose your signature silhouette. Discover traditional festive suits shimmering with zari, organically sourced co-ords, and floating drapes designed for contemporary ease.
          </p>
        </div>

        {/* Categories Grid (2 Columns on mobile, 4 Columns on desktop with adaptive tight gaps) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
          {categoriesList.map((category, index) => {
            const isActive = activeCategory === category.id;

            return (
              <motion.div
                id={`premium-cat-card-${category.id}`}
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => onCategorySelect(category.id)}
                className="group relative aspect-[4/5] bg-[#FAF7F5] border border-[#F5E9E2] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xs hover:shadow-[0_30px_60px_-15px_rgba(45,42,38,0.15)] hover:border-[#C6A664]/40 transition-all duration-700 cursor-pointer flex flex-col justify-end"
              >
                
                {/* Background high contrast image */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.06] transition-transform duration-[1.4s] ease-[cubic-bezier(0.25,1,0.5,1)]"
                  />
                  {/* Subtle color contrast gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/95 via-[#1A1816]/40 to-transparent group-hover:from-black/100 group-hover:via-black/55 transition-colors duration-500" />
                </div>

                {/* Micro Category Tag at top left */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10">
                  <span className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-white/95 backdrop-blur-md text-[#2D2A26] text-[7px] sm:text-[8px] font-sans font-bold tracking-[0.2em] rounded-full shadow-md border border-white/10 uppercase">
                    {category.tag}
                  </span>
                </div>

                {/* Accent corner arrow */}
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/25 bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:bg-[#C6A664] group-hover:border-transparent transition-all duration-300 shadow-lg">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 translate-y-0.5 -translate-x-0.5 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-300" />
                </div>

                {/* Content Overlay details - tighter padding on mobile for beautiful posture */}
                <div className="p-4 sm:p-6 md:p-7 relative z-10 text-white space-y-1 sm:space-y-2 select-none">
                  
                  <span className="text-[7px] sm:text-[8px] font-sans font-bold uppercase tracking-[0.25em] text-[#C6A664] block">
                    {category.subtitle}
                  </span>

                  <h3 className="text-base sm:text-xl md:text-2xl font-serif font-light tracking-wide text-[#FFF8F3] group-hover:text-white transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-[9px] sm:text-[11px] text-[#FAF7F5]/70 font-sans font-light leading-relaxed line-clamp-1 group-hover:text-[#FAF7F5]/90 transition-colors">
                    {category.description}
                  </p>

                  <div className="pt-2 sm:pt-3 border-t border-white/10 mt-2 sm:mt-3 flex items-center justify-between">
                    <span className="text-[8px] sm:text-[9px] font-sans uppercase font-semibold tracking-widest text-[#C6A664] group-hover:text-white transition-colors">
                      Explore Atelier
                    </span>
                    <span className="text-[#C6A664] font-serif transition-transform group-hover:translate-x-1 duration-300 text-xs sm:text-sm select-none">»</span>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
