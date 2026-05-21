/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Heart, ShoppingBag, Star, Sparkles } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onQuickView: () => void;
  onAddToCart: (size: string) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  // We keep M as standard fallback sizing for immediate adding from card hover
  const activeSize = "M";
  const hasOriginalPrice = product.originalPrice && product.originalPrice > product.price;

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={onQuickView}
      className="group relative bg-white rounded-3xl overflow-hidden border border-[#F5E9E2]/60 hover:border-[#D27E72]/45 shadow-xs hover:shadow-[0_20px_40px_rgba(210,126,114,0.08)] transition-all duration-500 cursor-pointer flex flex-col h-full"
    >
      
      {/* Luxury Product Asset Frame */}
      <div className="relative aspect-[3/4] w-full bg-[#FAF7F5] overflow-hidden select-none border-b border-[#F5E9E2]/30">
        
        {/* Elite Heritage Badges */}
        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10 flex flex-col space-y-1.5 pointer-events-none">
          {product.inStock === false && (
            <span
              id={`product-badge-soldout-${product.id}`}
              className="px-2 py-0.5 sm:px-3 sm:py-1 bg-[#4A4642]/95 backdrop-blur-md text-[#FFF8F3] text-[7px] sm:text-[8px] font-sans font-semibold tracking-[0.18em] uppercase rounded-full shadow-md border border-white/10"
            >
              SOLD OUT
            </span>
          )}
          {product.isBestSeller && product.inStock !== false && (
            <span
              id={`product-badge-best-${product.id}`}
              className="px-2 py-0.5 sm:px-3 sm:py-1 bg-[#2D2A26]/90 backdrop-blur-md text-[#FFF8F3] text-[7px] sm:text-[8px] font-sans font-semibold tracking-[0.18em] uppercase rounded-full shadow-md border border-white/5"
            >
              C U R A T E D
            </span>
          )}
          {product.isNewArrival && product.inStock !== false && (
            <span
              id={`product-badge-new-${product.id}`}
              className="px-2 py-0.5 sm:px-3 sm:py-1 bg-[#D27E72]/95 backdrop-blur-md text-white text-[7px] sm:text-[8px] font-sans font-semibold tracking-[0.18em] uppercase rounded-full shadow-md border border-[#D27E72]/15"
            >
              N E W
            </span>
          )}
        </div>

        {/* Wishlist Vault Action (Stop propagation so clicking it doesn't open quick-view) */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className={`absolute top-2 right-2 sm:top-4 sm:right-4 z-10 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-md border shadow-xs transition-all cursor-pointer focus:outline-hidden active:scale-90 ${
            isWishlisted
              ? "bg-[#D27E72] border-transparent text-white"
              : "bg-white/95 border-[#F5E9E2] text-[#2D2A26] hover:bg-white hover:text-[#D27E72]"
          }`}
          aria-label={isWishlisted ? "Remove from private storage" : "Add to private storage"}
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${isWishlisted ? "fill-current scale-110" : "scale-100"}`}
          />
        </button>

        {/* Asset Image */}
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
        />

        {/* 
          Atelier Premium Hover Action Overlay: Fades in nicely on hover.
          Contains a highly polished, prominent "Add to Cart" button.
          Clicks on this button trigger Add to Cart. We stop propagation so it doesn't trigger Quick View.
        */}
        <div className="absolute inset-0 bg-black/5 group-hover:bg-[#2D2A26]/15 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-end p-5 z-10 hidden sm:flex">
          {product.inStock !== false ? (
            <button
              id={`quick-cart-hover-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(activeSize);
              }}
              className="w-full py-3 px-4 bg-[#D27E72] hover:bg-[#2D2A26] text-white text-xs font-sans font-bold uppercase tracking-[0.15em] rounded-full shadow-lg flex items-center justify-center gap-2 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <button
              id={`quick-cart-hover-${product.id}`}
              disabled
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="w-full py-3 px-4 bg-[#8E867E] text-white/90 text-xs font-sans font-bold uppercase tracking-[0.15em] rounded-full shadow-lg flex items-center justify-center gap-2 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 cursor-not-allowed"
            >
              <span>Sold Out</span>
            </button>
          )}
        </div>

        {/* Fabric tag at bottom edge of image */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 bg-white/90 backdrop-blur-md py-1 sm:py-1.5 px-2.5 sm:px-3 rounded-lg sm:rounded-xl border border-white/20 text-[8px] sm:text-[9px] font-sans text-[#6B625B]/90 flex items-center justify-between shadow-xs z-5 duration-300 group-hover:opacity-0">
          <span className="flex items-center gap-1 font-medium">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#D27E72]" />
            <span className="truncate max-w-[80px] sm:max-w-none">Atelier {product.fabric.split(",")[0]}</span>
          </span>
          <span className="text-[7.5px] sm:text-[8px] uppercase tracking-widest text-[#D27E72] font-semibold hidden sm:inline">Verified Fit</span>
        </div>

      </div>

      {/* Product Info Section - Reduced to beautiful essential elements */}
      <div className="p-3.5 sm:p-5 flex flex-col justify-between flex-grow bg-white select-none">
        
        {/* Row 1: Title & Rating */}
        <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2">
          <h4 className="text-xs sm:text-snug md:text-sm font-serif text-[#2D2A26] tracking-wide font-normal group-hover:text-[#D27E72] transition-colors leading-snug line-clamp-2 pr-1">
            {product.title}
          </h4>
          <div className="flex items-center space-x-1 shrink-0 py-0.5 px-1.5 sm:px-2 bg-[#FAF7F5] rounded-full border border-[#F5E9E2]/50">
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#D27E72] text-[#D27E72]" />
            <span className="text-[9px] sm:text-[10px] font-bold font-sans text-[#2D2A26]">
              {product.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Row 2: Price and Quick Add */}
        <div className="flex items-center justify-between mt-1 sm:mt-2 pt-2 border-t border-[#F5E9E2]/50">
          <div className="flex items-baseline space-x-1.5 sm:space-x-2">
            <span className="text-sm sm:text-base font-sans font-semibold text-[#D27E72]">
              ${product.price.toFixed(2)}
            </span>
            {hasOriginalPrice && (
              <span className="text-[10px] sm:text-xs font-sans line-through text-[#6B625B]/40">
                ${product.originalPrice?.toFixed(2)}
              </span>
            )}
          </div>

          {/* Quick touch Add Button exclusively on mobile viewports for premium app luxury feel */}
          <button
            id={`quick-add-mobile-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              if (product.inStock !== false) {
                onAddToCart(activeSize);
              }
            }}
            disabled={product.inStock === false}
            className={`md:hidden w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 ${
              product.inStock === false
                ? "bg-[#6B625B]/10 text-[#6B625B]/40 cursor-not-allowed"
                : "bg-[#D27E72] text-white shadow-md active:bg-[#2D2A26]"
            }`}
            aria-label="Instant Add sizing M to bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
