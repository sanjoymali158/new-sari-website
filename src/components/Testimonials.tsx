/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquareQuote, Check } from "lucide-react";
import { Review } from "../types";

interface TestimonialsProps {
  initialReviews: Review[];
  onAddReview: (review: Review) => void;
  onAddToast: (msg: string, type: "success" | "info" | "error") => void;
}

export default function Testimonials({
  initialReviews,
  onAddReview,
  onAddToast,
}: TestimonialsProps) {
  const [showForm, setShowForm] = useState(false);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewProduct, setNewReviewProduct] = useState("Rosewood Meadow Linen Tunic");

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewText) {
      onAddToast("Please fill out your name and thoughts", "error");
      return;
    }

    const addedReview: Review = {
      id: `custom-rev-${Date.now()}`,
      name: newReviewName,
      rating: newReviewRating,
      text: newReviewText,
      date: "Today",
      verified: true,
      productTitle: newReviewProduct,
    };

    onAddReview(addedReview);
    onAddToast("Thank you! Your verified boutique review has been published.", "success");

    // Clear form
    setNewReviewName("");
    setNewReviewText("");
    setNewReviewRating(5);
    setShowForm(false);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#FFF8F3] border-t border-border-luxe">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] font-sans font-medium uppercase tracking-[0.3em] text-gold-luxe block mb-2">
            c l i e n t &nbsp; j o u r n a l
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-heading-luxe tracking-wide font-light">
            Boutique Appreciation
          </h2>
          <div className="w-12 h-[1px] bg-gold-luxe mx-auto my-4" />
          <p className="text-xs md:text-sm text-text-luxe font-light leading-relaxed">
            Read true letters of appreciation from contemporary women who have worn Saash Luxe designs at workspaces and wedding celebrations.
          </p>
        </div>

        {/* Dynamic Reviews listing grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialReviews.map((rev, index) => (
            <motion.div
              id={`review-card-${rev.id}`}
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#F5E9E2]/30 border border-border-luxe/40 rounded-3xl p-8 relative flex flex-col justify-between"
            >
              <MessageSquareQuote className="absolute right-6 top-6 w-9 h-9 text-gold-luxe/15" />

              <div>
                {/* Micro Verified Banner */}
                <div className="flex items-center space-x-2 text-green-700 mb-4 bg-green-50 w-fit px-2.5 py-0.5 rounded-full border border-green-100">
                  <span className="text-[8px] font-sans tracking-widest uppercase">
                    Verified Buyer
                  </span>
                </div>

                {/* Rating star panel */}
                <div className="flex text-gold-luxe mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? "fill-current" : "stroke-current text-border-luxe"}`}
                    />
                  ))}
                </div>

                <p className="text-xs md:text-sm font-sans italic text-heading-luxe tracking-wide leading-relaxed font-light">
                  “{rev.text}”
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-border-luxe/30 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-serif font-medium text-heading-luxe">
                    {rev.name}
                  </h4>
                  {rev.productTitle && (
                    <span className="text-[10px] text-text-luxe font-sans uppercase tracking-[0.05em] block">
                      Outfit: {rev.productTitle}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-mono text-text-luxe/60">
                  {rev.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to write a review */}
        <div className="mt-16 text-center">
          <button
            id="toggle-write-review-btn"
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-3 bg-transparent border border-gold-luxe hover:bg-gold-luxe text-gold-luxe hover:text-white text-xs font-sans tracking-widest uppercase rounded-full transition-all duration-300 focus:outline-hidden cursor-pointer"
          >
            {showForm ? "Close Journal Form" : "Compose Boutique Review"}
          </button>
        </div>

        {/* Collapsible Write a Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              id="write-review-form-wrapper"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-xl mx-auto mt-8 bg-card-luxe/10 border border-border-luxe rounded-3xl p-6 md:p-8 overflow-hidden"
            >
              <h3 className="text-xl font-serif text-heading-luxe tracking-wide font-light mb-4 text-center">
                Tell Us Your Saash Luxe Experience
              </h3>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                      Your Full Name
                    </label>
                    <input
                      id="rev-name-input"
                      type="text"
                      required
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      placeholder="e.g. Priadora S."
                      className="w-full px-4 py-2.5 bg-[#FFF8F3] border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                      Outfit Purchased
                    </label>
                    <select
                      id="rev-product-select"
                      value={newReviewProduct}
                      onChange={(e) => setNewReviewProduct(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#FFF8F3] border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe cursor-pointer"
                    >
                      <option>Gilded Dahlia Festive Anarkali</option>
                      <option>Rosewood Meadow Linen Tunic</option>
                      <option>Sand & Zari Minimal Lounge Set</option>
                      <option>Ivory Flora Mulmul Silk Tunic</option>
                      <option>Elysian Sage Flowing Ethnic Dress</option>
                    </select>
                  </div>
                </div>

                {/* Rating selection stars */}
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1.5">
                    Your Rating Selection
                  </label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((starIdx) => (
                      <button
                        id={`review-rate-star-btn-${starIdx}`}
                        key={starIdx}
                        type="button"
                        onClick={() => setNewReviewRating(starIdx)}
                        className="p-1 focus:outline-hidden text-gold-luxe"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            starIdx <= newReviewRating ? "fill-current" : "stroke-current text-border-luxe/80"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                    Your Review Thoughts
                  </label>
                  <textarea
                    id="rev-text-input"
                    rows={4}
                    required
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    placeholder="Describe the fabric sensation, garment flare, tailoring fit..."
                    className="w-full px-4 py-2.5 bg-[#FFF8F3] border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe"
                  />
                </div>

                <div className="text-center pt-2">
                  <button
                    id="submit-journal-review"
                    type="submit"
                    className="px-8 py-3 bg-gold-luxe hover:bg-heading-luxe text-white text-xs font-sans font-medium uppercase tracking-widest rounded-full transition-all focus:outline-hidden cursor-pointer"
                  >
                    Publish Verified Review
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
