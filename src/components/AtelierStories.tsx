/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Play, Sparkles, Heart, Star, Eye } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface AtelierStoriesProps {
  onQuickView: (product: Product) => void;
  wishlistIds?: string[];
  onToggleWishlist?: (product: Product) => void;
}

export default function AtelierStories({
  onQuickView,
  wishlistIds = [],
  onToggleWishlist,
}: AtelierStoriesProps) {
  // Map our first four premium masterpieces to the video stories
  const productsMapped: Product[] = [
    PRODUCTS[0], // Gilded Dahlia Anarkali Suit Set
    PRODUCTS[1], // Rosewood Meadow Kurti Set
    PRODUCTS[2], // Sand & Zari Minimal Co-ord Set
    PRODUCTS[3], // Ivory Flora Sharara Set
  ].filter(Boolean);

  // Exquisite background loops for authentic luxury textures
  const videoUrls = [
    "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054e0c0cde6e2f694e9f9a0c20ab1e7&profile_id=139&oauth2_token_id=57447761",
    "https://player.vimeo.com/external/435674703.sd.mp4?s=7f264177d6928e469c3a37fc32d84db8eec76587&profile_id=165&oauth2_token_id=57447761",
    "https://player.vimeo.com/external/540092134.sd.mp4?s=d7e63ef27b1f3c306df9a174dfbaf6cbe3b3fa3c&profile_id=165&oauth2_token_id=57447761",
    "https://player.vimeo.com/external/481116832.sd.mp4?s=e7a68cf2af0c00de51df6c7104b901594e9e7c3e&profile_id=165&oauth2_token_id=57447761",
  ];

  return (
    <section id="atelier-stories" className="py-24 bg-white border-t border-[#F5E9E2]/60 relative overflow-hidden">
      
      {/* Visual luxury accent elements */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#D27E72]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-[#E8DCC4]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Luxury Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 select-none">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D27E72] animate-pulse" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.35em] text-[#D27E72] block">
              A t e l i e r &nbsp; i n &nbsp; m o t i o n
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#D27E72] animate-pulse" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif text-[#2D2A26] tracking-wide font-light leading-tight">
            Cinematic Lookbooks
          </h2>
          <div className="w-12 h-[1px] bg-[#D27E72]/80 mx-auto my-4" />
          <p className="text-xs md:text-sm text-[#6B625B] font-light leading-relaxed max-w-md mx-auto">
            Peer inside our slow tailoring processes. Watch the living textures shimmer, and tap any story to instantly audit size guides & luxury specifications.
          </p>
        </div>

        {/* 4-Columns Product Video Row (Fully Responsive, adaptive grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {productsMapped.map((product, index) => {
            const videoUrl = videoUrls[index % videoUrls.length];
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <motion.div
                id={`atelier-story-card-${product.id}`}
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
                onClick={() => onQuickView(product)}
                className="group relative aspect-[9/16] bg-[#FAF7F5] border border-[#F5E9E2]/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#D27E72]/40 transition-all duration-500 cursor-pointer"
              >
                
                {/* Embedded Auto-playing Video element */}
                <video
                  src={videoUrl}
                  title={`${product.title} atelier film`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)]"
                />

                {/* Dark luxury contrast veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:via-black/10 transition-colors duration-400" />

                {/* Star Rating coordinate at top left */}
                <div className="absolute top-4 left-4 z-10 flex items-center space-x-1 py-0.5 px-2 bg-white/85 backdrop-blur-md rounded-full border border-white/10 select-none">
                  <Star className="w-3 h-3 fill-[#D27E72] text-[#D27E72]" />
                  <span className="text-[9px] font-sans font-bold text-[#2D2A26]">
                    {product.rating.toFixed(1)}
                  </span>
                </div>

                {/* Heart wishlist private vault trigger at top right */}
                <button
                  id={`story-wishlist-${product.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist?.(product);
                  }}
                  className={`absolute top-4 right-4 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer focus:outline-hidden active:scale-90 ${
                    isWishlisted
                      ? "bg-[#D27E72] border-transparent text-white"
                      : "bg-white/85 border-white/20 text-[#2D2A26] hover:bg-white hover:text-[#D27E72]"
                  }`}
                  aria-label="Add to private folder"
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-current" : ""}`} />
                </button>

                {/* Center Hover Play Action Indicator */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white scale-90 group-hover:scale-110 group-hover:bg-[#D27E72]/90 group-hover:border-transparent transition-all duration-300 shadow-md">
                    <Play className="w-5 h-5 fill-current ml-0.5 text-white" />
                  </div>
                </div>

                {/* Bottom Story Card Overlay info */}
                <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-white space-y-1 md:space-y-1.5 select-none z-10 flex flex-col justify-end">
                  
                  {/* Category */}
                  <span className="text-[8px] font-sans font-bold uppercase tracking-[0.2em] text-[#E8DCC4] block">
                    {product.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm md:text-base font-serif font-light tracking-wide text-[#FFF8F3] line-clamp-1 group-hover:text-[#E8DCC4] transition-colors">
                    {product.title}
                  </h3>

                  {/* Subtitle / Fabric info snippet */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[10px] font-sans font-semibold text-[#E8DCC4]">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-[8px] font-sans uppercase tracking-widest text-[#FFF8F3]/60 flex items-center space-x-1">
                      <Eye className="w-3 h-3 text-[#E8DCC4]" />
                      <span>Peep Inside</span>
                    </span>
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
