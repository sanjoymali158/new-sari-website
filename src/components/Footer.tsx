/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, ArrowRight, Instagram, Facebook, Pin } from "lucide-react";

interface FooterProps {
  onSectionScroll: (sectionId: string) => void;
  onAddToast: (msg: string, type: "success" | "info" | "error") => void;
}

export default function Footer({ onSectionScroll, onAddToast }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    // Validate email simplicity
    if (!newsletterEmail.includes("@")) {
      onAddToast("Please enter a valid boutique email address.", "error");
      return;
    }

    onAddToast("Congratulations! Solstice invitations and VIP codes dispatched.", "success");
    setNewsletterEmail("");
  };

  return (
    <footer id="footer" className="bg-[#151312] text-white pt-24 pb-12 border-t border-[#3A322C]/40">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#3A322C]/40">
        
        {/* Brand Showcase (Column 1 - 4 Cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="font-serif text-3xl font-light tracking-[0.3em] text-[#FFF8F3] block">
              SAASH LUXE
            </span>
            <div className="flex items-center space-x-1.5 uppercase font-sans tracking-[0.25em] text-[#D27E72] text-[9px] font-bold">
              <span>H e r i t a g e</span>
              <span>•</span>
              <span>A r t i s a n a l</span>
            </div>
          </div>
          
          <p className="text-xs font-sans font-light tracking-wide text-[#FAF7F5]/70 leading-relaxed max-w-sm">
            Timeless women’s luxury ethnic silhouettes crafted under bespoke structural guidelines. Bridging organically sourced flax and luxury satin linen with royal metallic zardozi & thread embroidery.
          </p>

          <div className="flex items-center space-x-3.5 pt-3">
            <a
              id="footer-insta-item"
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#E8DCC4] hover:text-white hover:border-[#D27E72] hover:bg-[#D27E72]/10 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            
            <a
              id="footer-fb-item"
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#E8DCC4] hover:text-white hover:border-[#D27E72] hover:bg-[#D27E72]/10 transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              id="footer-pin-item"
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#E8DCC4] hover:text-white hover:border-[#D27E72] hover:bg-[#D27E72]/10 transition-all duration-300"
              aria-label="Pinterest"
            >
              <Pin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links (Column 2 - 2 Cols) */}
        <div className="md:col-span-2 space-y-5">
          <h4 className="text-[10px] uppercase font-sans font-bold tracking-[0.25em] text-[#D27E72]">
            Boutique Explore
          </h4>
          <ul className="space-y-3.5 text-xs font-sans font-light text-[#FAF7F5]/85">
            <li>
              <button
                id="footer-home-btn"
                onClick={() => onSectionScroll("hero")}
                className="relative hover:text-[#D27E72] transition-colors cursor-pointer group pb-0.5"
              >
                Atelier Home
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
            <li>
              <button
                id="footer-cat-btn"
                onClick={() => onSectionScroll("categories")}
                className="relative hover:text-[#D27E72] transition-colors cursor-pointer group pb-0.5"
              >
                Signature Collections
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
            <li>
              <button
                id="footer-shop-btn"
                onClick={() => onSectionScroll("products")}
                className="relative hover:text-[#D27E72] transition-colors cursor-pointer group pb-0.5"
              >
                Atelier Showcase Shop
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
            <li>
              <button
                id="footer-story-btn"
                onClick={() => onSectionScroll("story")}
                className="relative hover:text-[#D27E72] transition-colors cursor-pointer group pb-0.5"
              >
                Our Legacy Story
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </button>
            </li>
          </ul>
        </div>

        {/* Support Options (Column 3 - 2 Cols) */}
        <div className="md:col-span-2 space-y-5">
          <h4 id="footer-support-services-header" className="text-[10px] uppercase font-sans font-bold tracking-[0.25em] text-[#D27E72]">
            Showroom Services
          </h4>
          <ul className="space-y-3.5 text-xs font-sans font-light text-[#FAF7F5]/85">
            <li>
              <a href="#cust" className="relative hover:text-[#D27E72] transition-colors group pb-0.5 block max-w-max">
                Bespoke Tailoring
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li>
              <a href="#cust" className="relative hover:text-[#D27E72] transition-colors group pb-0.5 block max-w-max">
                Premium Shipments
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li>
              <a href="#cust" className="relative hover:text-[#D27E72] transition-colors group pb-0.5 block max-w-max">
                Alterations Guild
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li>
              <a href="#cust" className="relative hover:text-[#D27E72] transition-colors group pb-0.5 block max-w-max">
                Sustainability Charter
                <span className="absolute bottom-0 left-0 w-0 h-[1.2px] bg-[#D27E72] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Forms (Column 4 - 3 Cols) */}
        <div className="md:col-span-3 space-y-5">
          <h4 className="text-[10px] uppercase font-sans font-bold tracking-[0.25em] text-[#D27E72]">
            Atelier Inner Circle
          </h4>
          <p className="text-xs font-sans font-light text-[#FAF7F5]/70 leading-relaxed">
            Register to receive early preview access, curated slow-fashion guides, and custom trunk show dates.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-3 pt-1">
            <div className="relative">
              <input
                id="newsletter-email-input"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="YOUR EMAIL CONCIERGE..."
                className="w-full bg-white/[0.03] border border-[#3A322C] px-4.5 py-3 rounded-full text-xs font-sans text-white placeholder:text-[#FAF7F5]/35 focus:outline-hidden focus:border-[#D27E72] focus:bg-white/[0.05] transition-all uppercase tracking-widest pr-12.5"
              />
              <button
                id="newsletter-submit-btn"
                type="submit"
                className="absolute right-1 top-1 w-8 h-8 rounded-full bg-[#D27E72] text-[white] hover:bg-[#FFF8F3] hover:text-[#2D2A26] transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Showrooms Coordinates & copyrights */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 flex flex-col md:flex-row justify-between items-center text-[10.5px] font-sans font-medium tracking-wider text-[#FAF7F5]/50 space-y-5 md:space-y-0 text-center">
        <div className="space-y-1.5 md:text-left text-center">
          <span className="text-[#E8DCC4] font-semibold">Flagship Showroom: 52B Shergil Marg, Chanakyapuri, New Delhi - 110021</span>
          <span className="block text-[#FAF7F5]/40 font-light text-[10px]">
            Private Concierge: concierge@saashluxe.com | WhatsApp Inquiries: +91 98123 45678
          </span>
        </div>

        <div className="font-light text-[#FAF7F5]/35 text-[9.5px]">
          <span>© 2026 SAASH LUXE. Design and bespoke tailoring curated with devotion.</span>
        </div>
      </div>
    </footer>
  );
}
