/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Eye, ShoppingBag, Heart, Star, Sparkles } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface CategorySectionProps {
  onCategorySelect?: (filter: string) => void;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product, size: string) => void;
  wishlistIds?: string[];
  onToggleWishlist?: (product: Product) => void;
}

export default function CategorySection({
  onCategorySelect,
  onQuickView,
  onAddToCart,
  wishlistIds = [],
  onToggleWishlist,
}: CategorySectionProps) {
  // Select exactly 7 premium best sellers
  // Filter products that are highly curated, ensuring exactly 7 unique luxury silhouettes are presented
  const bestSellers = PRODUCTS.slice(0, 7);

  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // We determine the maximum index dynamically depending on media size
  const [maxIndex, setMaxIndex] = useState(3); // Default 3 for desktop (7 total - 4 visible)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMaxIndex(3); // 4 visible, max = 3 (0, 1, 2, 3)
      } else if (window.innerWidth >= 768) {
        setMaxIndex(5); // 2 visible, max = 5
      } else {
        setMaxIndex(6); // 1 visible, max = 6
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Setup loop-around Auto Slide behavior
  useEffect(() => {
    const startAutoPlay = () => {
      stopAutoPlay();
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= maxIndex) {
            return 0; // Wrap around to the start
          }
          return prev + 1;
        });
      }, 4000); // Transitions beautifully every 4 seconds
    };

    const stopAutoPlay = () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };

    startAutoPlay();

    return () => stopAutoPlay();
  }, [maxIndex]);

  const slidePrev = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) return maxIndex;
      return prev - 1;
    });
  };

  const slideNext = () => {
    setCurrentIndex((prev) => {
      if (prev >= maxIndex) return 0;
      return prev + 1;
    });
  };

  return (
    <section id="categories" className="py-24 bg-[#FAF7F5] border-t border-[#F5E9E2] relative overflow-hidden">
      
      {/* Background soft ambiance blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#D27E72]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#E8DCC4]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        
        {/* luxury Section Header - Perfectly Centered */}
        <div className="flex flex-col items-center justify-center text-center mb-16 select-none relative z-10">
          
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D27E72] animate-pulse" />
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#D27E72] block">
                T h e &nbsp; A t e l i e r &nbsp; J e w e l s
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#D27E72] animate-pulse" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif text-[#2D2A26] tracking-wide font-light">
              Bestsellers Portfolio
            </h2>
            <p className="text-xs md:text-sm text-[#6B625B] mt-4 font-light leading-relaxed max-w-lg mx-auto">
              Discover our seven most-requested traditional masterpieces. Handcrafted over dozens of hours with high-concept organic fabrics and pristine embroidery.
            </p>
          </div>

        </div>

        {/* Outer track viewport with Floating Left/Right Arrows */}
        <div className="relative w-full group/slider">
          
          {/* Floating Left Arrow */}
          <button
            id="best-sellers-prev-btn"
            onClick={slidePrev}
            className="absolute -left-2 lg:-left-6 top-[40%] -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-[#F5E9E2] bg-white/95 backdrop-blur-md text-[#2D2A26] flex items-center justify-center shadow-lg transition-all hover:bg-[#D27E72] hover:text-white hover:border-transparent active:scale-95 cursor-pointer"
            aria-label="Previous masterpiece"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Floating Right Arrow */}
          <button
            id="best-sellers-next-btn"
            onClick={slideNext}
            className="absolute -right-2 lg:-right-6 top-[40%] -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-[#F5E9E2] bg-white/95 backdrop-blur-md text-[#2D2A26] flex items-center justify-center shadow-lg transition-all hover:bg-[#D27E72] hover:text-white hover:border-transparent active:scale-95 cursor-pointer"
            aria-label="Next masterpiece"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Viewport content */}
          <div className="overflow-hidden w-full pb-3">
            <motion.div
              id="best-sellers-slider-track"
              ref={trackRef}
              className="flex gap-6 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{
                transform: `translateX(calc(-${currentIndex * (maxIndex === 6 ? 86 : 100 / (maxIndex === 3 ? 4 : maxIndex === 5 ? 2 : 1))}% - ${currentIndex * (maxIndex === 6 ? 16 : 14.5 * (currentIndex / (maxIndex || 1)))}px))`
              }}
            >
              {bestSellers.map((item, index) => {
                const hasOriginalPrice = item.originalPrice && item.originalPrice > item.price;
                const isWishlisted = wishlistIds.includes(item.id);

                return (
                  <div
                    id={`best-seller-card-${item.id}`}
                    key={item.id}
                    className="w-[86%] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0 group relative bg-white border border-[#F5E9E2]/60 rounded-3xl p-3 shadow-xs hover:shadow-xl hover:border-[#D27E72]/45 transition-all duration-300"
                  >
                    
                    {/* Luxury Asset Frame */}
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF7F5] border border-[#F5E9E2]/30">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                      />

                      {/* Premium Tag Indicator overlay */}
                      <div className="absolute top-3 left-3 flex flex-col space-y-1.5 z-10">
                        <span className="px-2.5 py-1 bg-[#2D2A26]/85 backdrop-blur-md rounded-full text-[8px] font-sans font-semibold tracking-[0.15em] text-[#FFF8F3] uppercase shadow-xs">
                          B E S T &nbsp; S E L L E R
                        </span>
                        {item.isNewArrival && (
                          <span className="px-2.5 py-1 bg-[#D27E72]/90 backdrop-blur-md rounded-full text-[8px] font-sans font-semibold tracking-[0.15em] text-white uppercase self-start shadow-xs">
                            N E W
                          </span>
                        )}
                      </div>

                      {/* Quick Heart wishlist trigger */}
                      <button
                        id={`best-seller-wish-${item.id}`}
                        onClick={() => onToggleWishlist?.(item)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 hover:bg-[#D27E72] hover:text-white text-[#2D2A26] shadow-md flex items-center justify-center transition-all cursor-pointer z-10 active:scale-95"
                        aria-label="Add to private styling vault"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? "fill-[#D27E72] text-[#D27E72] hover:text-white" : ""}`} />
                      </button>

                      {/* Premium action overlays appearing on hover */}
                      <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3 z-10">
                        
                        {/* Detailed inspection button */}
                        <button
                          id={`best-seller-inspect-${item.id}`}
                          onClick={() => onQuickView?.(item)}
                          className="px-4 py-2 bg-[#2D2A26] text-[#FFF8F3] hover:bg-[#D27E72] text-[10px] uppercase font-sans tracking-widest rounded-full shadow-lg flex items-center space-x-1.5 transition-all cursor-pointer active:scale-95"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick View</span>
                        </button>

                        {/* Instant Add Bag button */}
                        <button
                          id={`best-seller-instant-add-${item.id}`}
                          onClick={() => onAddToCart?.(item, item.sizes[0] || "M")}
                          className="w-9 h-9 rounded-full bg-white text-[#2D2A26] hover:bg-[#D27E72] hover:text-white flex items-center justify-center shadow-lg transition-all cursor-pointer active:scale-95"
                          aria-label="Instant Add sizing S/M to bag"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>

                      </div>
                      
                      {/* Floating Fabric/Weave descriptor */}
                      <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/20 text-[9px] font-sans text-[#6B625B] truncate shadow-xs">
                        ✨ {item.fabric}
                      </div>

                    </div>

                    {/* Curated Product Text details */}
                    <div className="mt-4 px-1.5 space-y-1">
                      
                      {/* Category & Star rating coordinate */}
                      <div className="flex items-center justify-between text-[9px] font-sans font-medium text-[#D27E72]/80 uppercase tracking-widest">
                        <span>{item.category}</span>
                        <div className="flex items-center space-x-1 text-[#D27E72]">
                          <Star className="w-3.5 h-3.5 fill-current text-[#D27E72]" />
                          <span>{item.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      {/* Masterpiece Title */}
                      <h3 className="text-sm font-serif font-light text-[#2D2A26] group-hover:text-[#D27E72] transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      
                      {/* Masterpiece Subtitle */}
                      <p className="text-[11px] font-sans font-light text-[#6B625B]/85 italic line-clamp-1 leading-tight">
                        {item.subtitle}
                      </p>

                      {/* Pricing with optional discount percentage badge */}
                      <div className="pt-2.5 flex items-center justify-between border-t border-[#F5E9E2]/50 mt-2.5">
                        <div className="flex items-baseline space-x-2">
                          <span className="text-sm font-sans font-bold text-[#D27E72]">
                            ${item.price.toFixed(2)}
                          </span>
                          {hasOriginalPrice && (
                            <span className="text-xs font-sans text-[#6B625B]/50 line-through">
                              ${item.originalPrice?.toFixed(2)}
                            </span>
                          )}
                        </div>

                        <button
                          id={`buy-direct-${item.id}`}
                          onClick={() => onQuickView?.(item)}
                          className="text-[9px] font-sans uppercase tracking-widest font-semibold text-[#2D2A26] border-b border-[#2D2A26] hover:text-[#D27E72] hover:border-[#D27E72] pb-0.5 transition-all cursor-pointer"
                        >
                          Select Size
                        </button>
                      </div>

                    </div>

                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Dynamic Indicator dots below */}
        <div className="mt-8 flex items-center justify-center space-x-2 pb-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              id={`slide-indicator-${i}`}
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i ? "w-6 bg-[#D27E72]" : "w-1.5 bg-[#6B625B]/20 hover:bg-[#D27E72]/40"
              }`}
              aria-label={`Slide target group ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
