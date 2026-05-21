/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, Menu, X, ChevronLeft, ChevronRight, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  wishlistCount: number;
  onWishlistOpen: () => void;
  onSearchOpen: () => void;
  activeSection: string;
  onSectionScroll: (sectionId: string) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  currentView: "home" | "shop" | "contact";
  onViewChange: (view: "home" | "shop" | "contact") => void;
}

const TICKER_MESSAGES = [
  "COD AVAILABLE",
  "FREE PRIORITY SHIPPING ON ORDERS ABOVE $150",
  "FESTIVE ATELIER APPOINTMENTS DISPATCHED MONTHLY",
];

export default function Navbar({
  cartCount,
  onCartOpen,
  wishlistCount,
  onWishlistOpen,
  onSearchOpen,
  activeSection,
  onSectionScroll,
  selectedCategory,
  onCategorySelect,
  currentView,
  onViewChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [vipModalOpen, setVipModalOpen] = useState(false);

  // Auto-rotate ticker announcement
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_MESSAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Monitor scroll height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const nextTicker = () => {
    setTickerIndex((prev) => (prev + 1) % TICKER_MESSAGES.length);
  };

  const prevTicker = () => {
    setTickerIndex((prev) => (prev - 1 + TICKER_MESSAGES.length) % TICKER_MESSAGES.length);
  };

  // Nav categories mapped to system filter options
  const navLinks = [
    { value: "all", label: "Home", isHomeLink: true },
    { value: "shop-all", label: "Shop", isShopLink: true },
    { value: "co-ords", label: "Co-ords" },
    { value: "palazzo", label: "Palazzo Set" },
    { value: "sharara", label: "Sharara Set" },
    { value: "suits", label: "Suit Set" },
    { value: "contact", label: "Contact Us", isContactLink: true },
  ];

  const handleLinkClick = (link: any) => {
    setMobileMenuOpen(false);
    if (link.isHomeLink) {
      onViewChange("home");
      onCategorySelect("all");
      setTimeout(() => {
        onSectionScroll("hero");
      }, 50);
    } else if (link.isShopLink) {
      onViewChange("shop");
      onCategorySelect("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (link.isContactLink) {
      onViewChange("contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      onViewChange("shop");
      onCategorySelect(link.value);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Profile luxury alert
  const clickProfile = () => {
    setVipModalOpen(true);
  };

  return (
    <>
      {/* 1. TOP PREMIUM ROSEWOOD HEADER (Header 1) */}
      <div 
        id="luxury-top-ticker" 
        className="w-full bg-[#D27E72] hover:bg-[#C87466] text-white py-2.5 transition-colors relative z-55 flex items-center justify-between"
      >
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex items-center justify-between select-none">
          <button 
            id="prev-ticker-btn" 
            onClick={prevTicker} 
            className="text-white/60 hover:text-white transition-opacity p-1 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 overflow-hidden h-4 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                id={`ticker-text-${tickerIndex}`}
                key={tickerIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-[10px] md:text-xs font-sans font-semibold uppercase tracking-[0.2em] text-center"
              >
                {TICKER_MESSAGES[tickerIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <button 
            id="next-ticker-btn" 
            onClick={nextTicker} 
            className="text-white/60 hover:text-white transition-opacity p-1 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. PRIMARY MAIN NAVIGATION HEADER (Header 2) */}
      <header
        id="navbar-primary"
        className={`w-full z-100 transition-all duration-300 bg-[#FAF7F5] border-b border-[#F5E9E2] ${
          scrolled
            ? "fixed top-0 left-0 shadow-lg py-2 bg-[#FAF7F5]/95 backdrop-blur-md"
            : "relative py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between select-none">
          
          {/* Mobile hamburger menu button */}
          <button
            id="mobile-nav-toggle-btn"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-[#2D2A26] p-2 hover:bg-[#F5E9E2]/40 rounded-full transition-all cursor-pointer"
            aria-label="Toggle Navigation Drawer"
          >
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>

          {/* SAASH LUXE Logo Brand Header */}
          <button
            id="logo-brand-btn"
            onClick={() => {
              onViewChange("home");
              onCategorySelect("all");
              setTimeout(() => {
                onSectionScroll("hero");
              }, 50);
            }}
            className="text-left group cursor-pointer focus:outline-hidden"
          >
            <div className="flex items-center space-x-1">
              <span className="font-serif text-[22px] md:text-[28px] font-medium tracking-[0.16em] text-[#D27E72] block leading-none transition-transform group-hover:scale-[1.02]">
                SAASH
              </span>
              <span className="font-serif text-[11px] md:text-[13px] font-light tracking-[0.3em] text-[#6B625B] ml-2 block self-end uppercase leading-none pb-[1px]">
                LUXE
              </span>
            </div>
            <span className="text-[6px] md:text-[8px] font-sans font-light tracking-[0.4em] text-[#6B625B]/70 mt-1 block uppercase text-left">
              ATELIER OF ETHNIC MASTERPIECES
            </span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Imperial Boutique Navigation">
            {navLinks.map((link) => {
              // Highlight based on current matching filter state and view toggle
              const isSelected = 
                (link.isHomeLink && currentView === "home") ||
                (link.isShopLink && currentView === "shop" && selectedCategory === "all") ||
                (link.isContactLink && currentView === "contact") ||
                (!link.isHomeLink && !link.isShopLink && !link.isContactLink && currentView === "shop" && selectedCategory === link.value);
              return (
                <button
                  id={`nav-item-${link.value}`}
                  key={link.value}
                  onClick={() => handleLinkClick(link)}
                  className={`relative py-1 text-xs font-sans tracking-[0.2em] font-medium transition-all uppercase cursor-pointer focus:outline-hidden ${
                    isSelected
                      ? "text-[#D27E72]"
                      : "text-[#6B625B] hover:text-[#D27E72]"
                  }`}
                >
                  <span className="hover:tracking-[0.22em] transition-all duration-300">
                    {link.label}
                  </span>
                  
                  {isSelected && (
                    <motion.span
                      layoutId="activeLuxuryNavBead"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#D27E72]"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions Bar layout */}
          <div className="flex items-center space-x-1 md:space-x-3">
            {/* Find Search Input Handle */}
            <button
              id="header-bar-search-trigger"
              onClick={onSearchOpen}
              className="p-2 text-[#2D2A26] hover:text-[#D27E72] hover:bg-[#F5E9E2]/50 rounded-full transition-all cursor-pointer focus:outline-hidden text-center"
              aria-label="Search Catalog"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Account Profile Handle */}
            <button
              id="header-bar-profile-trigger"
              onClick={clickProfile}
              className="p-2 text-[#2D2A26] hover:text-[#D27E72] hover:bg-[#F5E9E2]/50 rounded-full transition-all cursor-pointer focus:outline-hidden text-center"
              aria-label="VIP Profile Login"
            >
              <User className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Saved Closet (Wishlist) */}
            <button
              id="header-bar-wishlist-trigger"
              onClick={onWishlistOpen}
              className="p-2 text-[#2D2A26] hover:text-[#D27E72] hover:bg-[#F5E9E2]/50 rounded-full transition-all relative cursor-pointer focus:outline-hidden text-center"
              aria-label="Wishlist Vault"
            >
              <Heart className={`w-5 h-5 stroke-[1.5] ${wishlistCount > 0 ? "fill-[#D27E72] text-[#D27E72]" : ""}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-[7px] h-[7px] bg-[#D27E72] rounded-full ring-2 ring-[#FAF7F5]" />
              )}
            </button>

            {/* Shopping Bag (Cart) */}
            <button
              id="header-bar-cart-trigger"
              onClick={onCartOpen}
              className="p-2 text-[#2D2A26] hover:text-[#D27E72] hover:bg-[#F5E9E2]/50 rounded-full transition-all relative cursor-pointer focus:outline-hidden text-center"
              aria-label="Shopping Drawer"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#D27E72] text-[#FFF8F3] text-[9px] font-sans flex items-center justify-center font-bold leading-none border border-[#FAF7F5]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

        </div>
      </header>

      {/* 3. MOBILE IMPERIAL NAV DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              id="mobile-drawer-backdrop-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#2D2A26]/80 backdrop-blur-sm z-110"
            />

            <motion.div
              id="mobile-drawer-container-main"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 w-[300px] bg-[#FAF7F5] p-6 shadow-2xl z-111 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F5E9E2]">
                  <div>
                    <span className="font-serif text-lg tracking-[0.2em] font-medium text-[#D27E72] block">
                      SAASH LUXE
                    </span>
                    <span className="text-[7px] text-[#6B625B] font-sans tracking-widest uppercase block mt-1">
                      Privilege Showroom Drawer
                    </span>
                  </div>
                  
                  <button
                    id="mobile-nav-panel-dismiss"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#2D2A26] hover:bg-[#F5E9E2] p-2 rounded-full transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-4 pt-6">
                  {navLinks.map((link) => {
                    const isSelected = 
                      (link.isHomeLink && currentView === "home") ||
                      (link.isShopLink && currentView === "shop" && selectedCategory === "all") ||
                      (link.isContactLink && currentView === "contact") ||
                      (!link.isHomeLink && !link.isShopLink && !link.isContactLink && currentView === "shop" && selectedCategory === link.value);
                    return (
                      <button
                        id={`mobile-drawer-item-${link.value}`}
                        key={link.value}
                        onClick={() => handleLinkClick(link)}
                        className={`text-left py-2.5 text-xs font-sans tracking-[0.25em] font-semibold uppercase transition-all duration-300 border-b border-[#F5E9E2]/30 flex items-center justify-between ${
                          isSelected ? "text-[#D27E72]" : "text-[#6B625B] hover:text-[#D27E72]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-gold-luxe/40 text-[10px]">✦</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-[#F5E9E2] pt-6 space-y-3 mt-6 bg-[#F5E9E2]/20 rounded-2xl p-4">
                <span className="text-[10px] font-sans font-semibold tracking-wider text-[#D27E72] block">Showroom Support</span>
                <span className="text-[9px] font-sans text-[#6B625B] leading-[1.6] block">
                  New Delhi: concierge@saashluxe.com<br />
                  WhatsApp Concierge: +91 98123 45678
                </span>
                <span className="text-[8px] font-sans text-[#6B625B]/60 block border-t border-[#F5E9E2]/50 pt-2">
                  ✦ Priority shipment options and custom tailors consultation available on demand.
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. SILK-TOUCH VIP PRIVILEGE MODAL DIALOG */}
      <AnimatePresence>
        {vipModalOpen && (
          <div id="vip-portal-root" className="fixed inset-0 z-120 flex items-center justify-center p-4">
            
            {/* Dark luxury backdrop */}
            <motion.div
              id="vip-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setVipModalOpen(false)}
              className="fixed inset-0 bg-[#2D2A26] backdrop-blur-xs"
            />

            {/* Privilege dialog */}
            <motion.div
              id="vip-dialog-box"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.45 }}
              className="relative w-full max-w-sm bg-[#FFF8F3] border border-[#F5E9E2] rounded-[32px] p-6 text-center shadow-2xl z-20 overflow-hidden"
            >
              {/* Gold luxury border accent line */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-[#D27E72]" />

              <div className="mx-auto w-10 h-10 rounded-full bg-[#FAF7F5] border border-[#F5E9E2] flex items-center justify-center mt-3 mb-4 select-none">
                <User className="w-5 h-5 text-[#D27E72]" />
              </div>

              <span className="text-[9px] font-sans font-bold uppercase tracking-[0.25em] text-[#D27E72] block">
                P R I V I L E G E &nbsp; A C C E S S
              </span>
              
              <h3 className="text-xl font-serif text-[#2D2A26] tracking-wide mt-2">
                Showroom Privilege
              </h3>
              
              <p className="text-xs text-[#6B625B] leading-relaxed mt-3 font-light">
                Saash Luxe member credentials are brand-authorized directly by the atelier. Registered phone lines are eligible for verified VIP logins.
              </p>

              <div className="mt-6 flex flex-col space-y-3">
                <a
                  id="vip-whatsapp-action"
                  href="https://wa.me/919812345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#D27E72] text-[#FFFBF8] hover:bg-[#2D2A26] text-[10px] font-sans font-bold uppercase tracking-widest rounded-full transition-all duration-300"
                >
                  Contact Concierge
                </a>
                <button
                  id="vip-close-action"
                  onClick={() => setVipModalOpen(false)}
                  className="w-full py-3 bg-transparent text-[#6B625B] hover:text-[#2D2A26] text-[10px] font-sans font-bold uppercase tracking-widest rounded-full transition-all duration-300"
                >
                  Back to Showroom
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
