/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, Heart, Check, Sparkles } from "lucide-react";
import { Product } from "../types";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [addedNote, setAddedNote] = useState(false);

  if (!product) return null;

  // Initialize selected size if empty
  if (!selectedSize && product.sizes.length > 0) {
    setSelectedSize(product.sizes[0]);
  }

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize);
    setAddedNote(true);
    setTimeout(() => setAddedNote(false), 2000);
  };

  const imagesToShow = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="product-modal-root" className="fixed inset-0 z-100 overflow-y-auto">
          {/* Dark luxury backdrop blur */}
          <motion.div
            id="product-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2D2A26] backdrop-blur-xs"
          />

          {/* Modal Container */}
          <div className="flex min-h-full items-center justify-center p-4 md:p-8">
            <motion.div
              id={`quick-view-dialog-${product.id}`}
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: "spring", duration: 0.6, bounce: 0.15 }}
              className="relative w-full max-w-4xl bg-bg-luxe rounded-3xl overflow-hidden shadow-2xl border border-border-luxe max-h-[90vh] overflow-y-auto"
            >
              
              {/* Close Button Trigger */}
              <button
                id="quit-quick-view-btn"
                onClick={onClose}
                className="absolute top-5 right-5 z-20 w-8 h-8 rounded-full bg-heading-luxe text-[#FFF8F3] hover:bg-gold-luxe hover:scale-105 transition-all flex items-center justify-center cursor-pointer focus:outline-hidden"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                
                {/* Product Galleries (Left Column) */}
                <div className="md:col-span-5 bg-card-luxe/15 p-6 flex flex-col justify-between border-r border-border-luxe/30 max-h-[90vh] overflow-y-auto">
                  
                  {/* Active Visual Showcase with natural referrer policy */}
                  <div className="flex-grow flex items-center justify-center aspect-3/4 bg-[#F5E9E2]/30 rounded-2xl overflow-hidden">
                    <motion.img
                      id="quick-view-active-image"
                      key={activeMediaIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.35 }}
                      src={imagesToShow[activeMediaIndex]}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center max-h-[420px]"
                    />
                  </div>

                  {/* Thumbnail gallery items selector */}
                  {imagesToShow.length > 1 && (
                    <div className="mt-4 flex items-center justify-center space-x-2.5">
                      {imagesToShow.map((thumbUrl, idx) => (
                        <button
                          id={`quick-thumb-${idx}`}
                          key={idx}
                          onClick={() => setActiveMediaIndex(idx)}
                          className={`w-14 h-18 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            idx === activeMediaIndex ? "border-gold-luxe" : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={thumbUrl}
                            alt={`Thumbnail preview ${idx}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Handcrafted story badge */}
                  {product.handcraftDetails && (
                    <div className="mt-6 p-4 rounded-xl bg-[#F5E9E2]/50 border border-border-luxe/40 flex items-start space-x-3.5">
                      <Sparkles className="w-5 h-5 text-gold-luxe shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] uppercase font-sans tracking-wider text-gold-luxe block font-semibold">
                          Our Artisans
                        </span>
                        <p className="text-[10px] font-sans text-text-luxe leading-relaxed mt-0.5">
                          {product.handcraftDetails}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Purchasing form (Right Column) */}
                <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
                  <div>
                    {/* Collection badge and stars panel */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-gold-luxe">
                        {product.category}
                      </span>
                      
                      <div className="flex items-center space-x-1 text-gold-luxe">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < Math.floor(product.rating)
                                  ? "fill-current stroke-current"
                                  : "stroke-current text-border-luxe"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-sans text-text-luxe font-medium ml-1">
                          {product.rating} ({product.reviewsCount} reviews)
                        </span>
                      </div>
                    </div>

                    {/* Titles */}
                    <h3 className="text-2xl md:text-3xl font-serif font-light text-heading-luxe tracking-wide mb-1">
                      {product.title}
                    </h3>
                    
                    <p className="text-sm font-serif italic text-gold-luxe mb-4">
                      {product.subtitle}
                    </p>

                    {/* Price panel */}
                    <div className="flex items-baseline space-x-3 mb-6">
                      <span className="text-2xl font-serif text-heading-luxe font-medium">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm font-sans line-through text-text-luxe/50">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Elegant Divider */}
                    <hr className="border-border-luxe/50 my-5" />

                    {/* Story description */}
                    <p className="text-xs md:text-sm font-sans text-text-luxe/90 leading-relaxed font-light mb-6">
                      {product.description}
                    </p>

                    {/* Technical details list */}
                    <div className="mb-6">
                      <h4 className="text-[10px] uppercase font-sans tracking-widest text-heading-luxe font-semibold mb-3">
                        Outfit Details
                      </h4>
                      <ul className="space-y-2">
                        {product.details.map((detail, index) => (
                          <li key={index} className="flex items-start text-xs font-sans font-light text-text-luxe">
                            <span className="text-gold-luxe mr-2.5 mt-0.5">✦</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Fabric details specification */}
                    <div className="mb-6 flex gap-4 items-center">
                      <span className="text-[10px] uppercase font-sans tracking-widest text-heading-luxe font-semibold">
                        Fabric Base:
                      </span>
                      <span className="px-3.5 py-1 bg-card-luxe text-heading-luxe text-xs font-serif italic rounded-full border border-border-luxe/40">
                        {product.fabric}
                      </span>
                    </div>

                    {/* Size Selector Grid with layout feedback guidance */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] uppercase font-sans tracking-widest text-heading-luxe font-semibold">
                          Boutique Select Size:
                        </span>
                        
                        <button
                          id="size-guide-modal-btn"
                          onClick={() => {
                            alert("Boutique Size Guide:\nXS: Bust 32\" | Waist 26\" | Hip 36\"\nS: Bust 34\" | Waist 28\" | Hip 38\"\nM: Bust 36\" | Waist 30\" | Hip 40\"\nL: Bust 38\" | Waist 32\" | Hip 42\"\nXL: Bust 40\" | Waist 34\" | Hip 44\"\n\nFits true to size. Our fabrics feature pre-shrunk premium fibers.");
                          }}
                          className="text-[10px] text-gold-luxe hover:underline font-sans uppercase tracking-[0.1em]"
                        >
                          Size Guide & Fit
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {product.sizes.map((sz) => {
                          const isSelected = selectedSize === sz;
                          return (
                            <button
                              id={`detail-size-btn-${sz}`}
                              key={sz}
                              onClick={() => setSelectedSize(sz)}
                              className={`w-11 h-11 rounded-full text-xs font-sans tracking-[0.05em] flex items-center justify-center border transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-heading-luxe border-heading-luxe text-white scale-103 shadow-md"
                                  : "border-border-luxe text-text-luxe bg-transparent hover:border-gold-luxe"
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar (Add to Cart / Save to Wishlist) */}
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border-luxe/30">
                    <button
                      id="modal-add-to-cart"
                      onClick={handleAddToCart}
                      className="flex-grow flex items-center justify-center space-x-3 px-8 py-4 bg-gold-luxe hover:bg-heading-luxe text-white font-sans text-xs tracking-widest font-medium uppercase rounded-full shadow-lg transition-all duration-300 cursor-pointer focus:outline-hidden"
                    >
                      {addedNote ? (
                        <>
                          <Check className="w-4 h-4 text-white" />
                          <span>Added with Love</span>
                        </>
                      ) : (
                        <span>Add To Shopping Bag | ${(product.price).toFixed(2)}</span>
                      )}
                    </button>

                    <button
                      id="modal-toggle-wishlist"
                      onClick={onToggleWishlist}
                      className={`w-12 h-12 rounded-full border border-border-luxe flex items-center justify-center transition-all cursor-pointer focus:outline-hidden ${
                        isWishlisted
                          ? "bg-gold-luxe border-gold-luxe text-white"
                          : "bg-transparent hover:bg-card-luxe text-text-luxe"
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
