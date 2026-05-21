/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronDown, ChevronUp, Check, RefreshCw, X, ShoppingBag, Eye, Heart, Star, SlidersHorizontal
} from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";
import ProductCard from "./ProductCard";

interface ShopPageProps {
  initialCategory?: string;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
}

export default function ShopPage({
  initialCategory = "all",
  onQuickView,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
}: ShopPageProps) {
  // Sync selected collection category
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  // Sync state if initialCategory changes
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // Sidebar accordions collapse tracker
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(true);
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);

  // Availability choices ("in" or "out")
  const [selectedStock, setSelectedStock] = useState<string[]>([]);

  // Price limits
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  // Sort choices
  const [activeSort, setActiveSort] = useState<string>("best-selling");
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Mobile drawer state
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sort choices details matching the screenshot perfectly
  const sortChoices = [
    { id: "featured", label: "Featured" },
    { id: "relevant", label: "Most relevant" },
    { id: "best-selling", label: "Best selling" },
    { id: "alphabetical-az", label: "Alphabetically, A-Z" },
    { id: "alphabetical-za", label: "Alphabetically, Z-A" },
    { id: "price-asc", label: "Price, low to high" },
    { id: "price-desc", label: "Price, high to low" },
    { id: "date-old-new", label: "Date, old to new" },
    { id: "date-new-old", label: "Date, new to old" },
  ];

  const activeSortLabel = useMemo(() => {
    return sortChoices.find(sc => sc.id === activeSort)?.label || "Best selling";
  }, [activeSort]);

  // Handle outside click to shut sort dropdown
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Collection options with counters
  const categories = [
    { id: "all", name: "All Masterpieces", count: PRODUCTS.length },
    { id: "suits", name: "Suit Set", count: PRODUCTS.filter(p => p.collection === "suits").length },
    { id: "co-ords", name: "Co-ord Set", count: PRODUCTS.filter(p => p.collection === "co-ords").length },
    { id: "sharara", name: "Sharara Set", count: PRODUCTS.filter(p => p.collection === "sharara").length },
    { id: "palazzo", name: "Palazzo Set", count: PRODUCTS.filter(p => p.collection === "palazzo").length },
  ];

  // Stock helpers
  const stockInCount = PRODUCTS.filter(p => p.inStock !== false).length;
  const stockOutCount = PRODUCTS.filter(p => p.inStock === false).length;

  const toggleStock = (value: string) => {
    if (selectedStock.includes(value)) {
      setSelectedStock(selectedStock.filter(item => item !== value));
    } else {
      setSelectedStock([...selectedStock, value]);
    }
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSelectedStock([]);
    setMinPrice("");
    setMaxPrice("");
    setActiveSort("best-selling");
  };

  // Advanced filtration logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Collections Filtering
      if (selectedCategory !== "all" && product.collection !== selectedCategory) {
        return false;
      }

      // 2. Stock Accessibility Filtering
      if (selectedStock.length > 0) {
        const isInStock = product.inStock !== false;
        const matchesInStock = selectedStock.includes("in") && isInStock;
        const matchesOutOfStock = selectedStock.includes("out") && !isInStock;
        if (!matchesInStock && !matchesOutOfStock) {
          return false;
        }
      }

      // 3. Price Segment Filtering
      const productPrice = product.price;
      if (minPrice !== "" && !isNaN(parseFloat(minPrice))) {
        if (productPrice < parseFloat(minPrice)) return false;
      }
      if (maxPrice !== "" && !isNaN(parseFloat(maxPrice))) {
        if (productPrice > parseFloat(maxPrice)) return false;
      }

      return true;
    }).sort((a, b) => {
      // Sorting strategies mapped beautifully
      if (activeSort === "price-asc") return a.price - b.price;
      if (activeSort === "price-desc") return b.price - a.price;
      if (activeSort === "best-selling") {
        const scoreA = (a.isBestSeller ? 200 : 0) + a.rating;
        const scoreB = (b.isBestSeller ? 200 : 0) + b.rating;
        return scoreB - scoreA;
      }
      if (activeSort === "relevant") return b.rating - a.rating;
      if (activeSort === "alphabetical-az") return a.title.localeCompare(b.title);
      if (activeSort === "alphabetical-za") return b.title.localeCompare(a.title);
      if (activeSort === "date-new-old") {
        const scoreA = a.isNewArrival ? 1 : 0;
        const scoreB = b.isNewArrival ? 1 : 0;
        return scoreB - scoreA;
      }
      if (activeSort === "date-old-new") {
        const scoreA = a.isNewArrival ? 1 : 0;
        const scoreB = b.isNewArrival ? 1 : 0;
        return scoreA - scoreB;
      }
      return 0; // featured (default array sequence)
    });
  }, [selectedCategory, selectedStock, minPrice, maxPrice, activeSort]);

  // Breadcrumb category name helper
  const categoryHeaderTitle = useMemo(() => {
    if (selectedCategory === "all") return "Atelier Boutique";
    const found = categories.find(c => c.id === selectedCategory);
    return found ? found.name : "Atelier Boutique";
  }, [selectedCategory]);

  return (
    <div className="relative min-h-screen bg-[#FAF7F5] pt-12 pb-24 font-sans text-[#2D2A26] selection:bg-[#D27E72]/15 selection:text-[#2D2A26]">
      {/* Visual background details */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#C6A664]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#D27E72]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Breadcrumb row perfectly representing reference */}
        <div className="flex items-center space-x-2 text-[11px] font-sans text-[#6B625B]/70 mb-8 border-b border-[#F5E9E2]/50 pb-4 select-none">
          <span className="hover:text-[#D27E72] transition-colors cursor-pointer" onClick={handleResetFilters}>
            Home
          </span>
          <span className="text-[#6B625B]/40">&gt;</span>
          <span className="text-[#2D2A26] font-medium uppercase tracking-wider text-[10px]">
            {selectedCategory === "all" ? "All Masterpieces" : categories.find(c => c.id === selectedCategory)?.name}
          </span>
        </div>

        {/* Layout Row */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
          
          {/* COLUMN 1: LEFT SIDEBAR WITH EXACTLY 3 COLLAPSIBLE SECTIONS */}
          <aside className="space-y-6 lg:block select-none">
            
            {/* Header indicator for mobile only */}
            <div className="lg:hidden flex items-center justify-between pb-4 border-b border-[#F5E9E2]">
              <span className="text-sm font-sans font-bold uppercase tracking-wider text-[#6B625B]">Atelier Filter Options</span>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="text-[#D27E72] text-xs font-bold uppercase tracking-wider"
              >
                Close
              </button>
            </div>

            {/* SECTION 1: COLLECTIONS ACCORDION */}
            <div className="border-b border-[#F2E5DC] pb-5">
              <button
                id="sidebar-collections-header"
                onClick={() => setIsCollectionsOpen(!isCollectionsOpen)}
                className="w-full flex items-center justify-between py-2 text-[#2D2A26] hover:text-[#D27E72] transition-colors cursor-pointer group"
              >
                <span className="text-base font-serif tracking-wide font-normal text-[#2D2A26] group-hover:text-[#D27E72]">
                  Collections
                </span>
                {isCollectionsOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#6B625B] group-hover:text-[#D27E72] transition-transform" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B625B] group-hover:text-[#D27E72] transition-transform" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {isCollectionsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 space-y-2.5">
                      {categories.map((cat) => {
                        const isCatSelected = selectedCategory === cat.id;
                        return (
                          <button
                            id={`sidebar-collection-option-${cat.id}`}
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`w-full flex items-center justify-between text-left py-1 text-xs font-sans rounded-lg transition-all ${
                              isCatSelected
                                ? "text-[#D27E72] font-semibold"
                                : "text-[#6B625B] hover:text-[#D27E72]"
                            }`}
                          >
                            <span className="uppercase tracking-wider">{cat.name}</span>
                            <span className="text-[10px] font-mono text-[#6B625B]/40">({cat.count})</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SECTION 2: AVAILABILITY ACCORDION */}
            <div className="border-b border-[#F2E5DC] pb-5">
              <button
                id="sidebar-availability-header"
                onClick={() => setIsAvailabilityOpen(!isAvailabilityOpen)}
                className="w-full flex items-center justify-between py-2 text-[#2D2A26] hover:text-[#D27E72] transition-colors cursor-pointer group"
              >
                <span className="text-base font-serif tracking-wide font-normal text-[#2D2A26] group-hover:text-[#D27E72]">
                  Availability
                </span>
                {isAvailabilityOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#6B625B] group-hover:text-[#D27E72] transition-transform" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B625B] group-hover:text-[#D27E72] transition-transform" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {isAvailabilityOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 space-y-3">
                      {/* IN STOCK checkbox */}
                      <label 
                        onClick={() => toggleStock("in")}
                        className="flex items-center justify-between text-xs text-[#6B625B] hover:text-[#D27E72] cursor-pointer group"
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-all ${
                            selectedStock.includes("in") 
                              ? "bg-[#D27E72] border-transparent text-white" 
                              : "border-[#D2A09B]/40 bg-white"
                          }`}>
                            {selectedStock.includes("in") && <Check className="w-2.5 h-2.5" />}
                          </div>
                          <span className="uppercase tracking-wider">In Stock</span>
                        </div>
                        <span className="text-[10px] font-mono text-[#6B625B]/40">({stockInCount})</span>
                      </label>

                      {/* OUT OF STOCK checkbox */}
                      <label 
                        onClick={() => toggleStock("out")}
                        className="flex items-center justify-between text-xs text-[#6B625B] hover:text-[#D27E72] cursor-pointer group"
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-all ${
                            selectedStock.includes("out") 
                              ? "bg-[#D27E72] border-transparent text-white" 
                              : "border-[#D2A09B]/40 bg-white"
                          }`}>
                            {selectedStock.includes("out") && <Check className="w-2.5 h-2.5" />}
                          </div>
                          <span className="uppercase tracking-wider">Out of Stock</span>
                        </div>
                        <span className="text-[10px] font-mono text-[#6B625B]/40">({stockOutCount})</span>
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SECTION 3: PRICE ACCORDION */}
            <div className="border-b border-[#F2E5DC] pb-5">
              <button
                id="sidebar-price-header"
                onClick={() => setIsPriceOpen(!isPriceOpen)}
                className="w-full flex items-center justify-between py-2 text-[#2D2A26] hover:text-[#D27E72] transition-colors cursor-pointer group"
              >
                <span className="text-base font-serif tracking-wide font-normal text-[#2D2A26] group-hover:text-[#D27E72]">
                  Price
                </span>
                {isPriceOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#6B625B] group-hover:text-[#D27E72] transition-transform" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B625B] group-hover:text-[#D27E72] transition-transform" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {isPriceOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-3">
                      <div className="flex items-center space-x-2">
                        {/* Minimum Price input box */}
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-sans text-[#6B625B]/45 font-semibold">$</span>
                          <input
                            id="price-filter-min"
                            type="number"
                            min="0"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="w-full bg-white border border-[#F5E9E2] pl-6 pr-2 py-2 rounded-xl text-xs font-sans text-[#2D2A26] placeholder:text-[#6B625B]/35 focus:outline-hidden focus:border-[#D27E72] transition-all"
                          />
                        </div>
                        <span className="text-xs text-[#6B625B]/40 font-mono">—</span>
                        {/* Maximum Price input box */}
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-sans text-[#6B625B]/45 font-semibold">$</span>
                          <input
                            id="price-filter-max"
                            type="number"
                            min="0"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="w-full bg-white border border-[#F5E9E2] pl-6 pr-2 py-2 rounded-xl text-xs font-sans text-[#2D2A26] placeholder:text-[#6B625B]/35 focus:outline-hidden focus:border-[#D27E72] transition-all"
                          />
                        </div>
                      </div>

                      {/* Quick price helper filters */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <button
                          onClick={() => { setMinPrice(""); setMaxPrice("100"); }}
                          className="px-2.5 py-1 bg-white hover:bg-[#D27E72]/15 border border-[#F5E9E2] rounded-full text-[9px] uppercase tracking-wider text-[#6B625B]/80 font-bold transition-colors cursor-pointer"
                        >
                          Under $100
                        </button>
                        <button
                          onClick={() => { setMinPrice("100"); setMaxPrice("150"); }}
                          className="px-2.5 py-1 bg-white hover:bg-[#D27E72]/15 border border-[#F5E9E2] rounded-full text-[9px] uppercase tracking-wider text-[#6B625B]/80 font-bold transition-colors cursor-pointer"
                        >
                          $100 - $150
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Clear specification values button */}
            {(selectedCategory !== "all" || selectedStock.length > 0 || minPrice !== "" || maxPrice !== "" || activeSort !== "best-selling") && (
              <button
                id="sidebar-clear-specifications"
                onClick={handleResetFilters}
                className="w-full mt-3 flex items-center justify-center space-x-2 py-3 px-4 bg-transparent border border-[#E8D4C8] hover:bg-[#D27E72]/10 hover:text-[#D27E72] text-[10px] font-sans font-bold uppercase tracking-[0.15em] rounded-full transition-all duration-300 cursor-pointer text-[#6B625B]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Clear Specifications</span>
              </button>
            )}

          </aside>

          {/* COLUMN 2: PRODUCTS WORKSPACE VIEWPORT */}
          <main className="col-span-1 lg:col-span-3 space-y-8">
            
            {/* SEARCH AND FILTER STATUS INFO ROW WITH TOP-RIGHT SORT DROPDOWN */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#F5E9E2]/70 pb-5">
              
              {/* Product Counter Status Label representing Reference perfectly */}
              <div>
                <p className="text-sm font-sans font-normal text-[#6B625B] select-none">
                  There are <strong className="text-[#2D2A26] font-semibold">{filteredProducts.length}</strong> results in total
                </p>
              </div>

              {/* Dynamic top control row */}
              <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center space-x-2.5 py-2 px-4 bg-white border border-[#F5E9E2] hover:bg-[#D27E72]/10 text-[#2D2A26] text-xs font-sans font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#D27E72]" />
                  <span>Customize</span>
                </button>

                {/* PREMIUM CUSTOM SELECT DROPDOWN FOR SORTING */}
                <div ref={sortDropdownRef} className="relative z-30 select-none">
                  <button
                    id="top-sort-dropdown-trigger"
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    className="flex items-center space-x-1 py-2 px-4 bg-transparent hover:bg-white/80 rounded-xl transition-all cursor-pointer text-xs"
                  >
                    <span className="text-[#6B625B] font-light">Sort by:</span>
                    <span className="text-[#D27E72] font-semibold">{activeSortLabel}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-[#D27E72] transition-transform duration-300 ${isSortOpen ? "rotate-180" : "rotate-0"}`} />
                  </button>

                  <AnimatePresence>
                    {isSortOpen && (
                      <motion.div
                        id="top-sort-dropdown-menu"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute right-0 mt-1.5 w-56 bg-white border border-[#F5E9E2] rounded-2xl shadow-[0_16px_35px_rgba(45,42,38,0.1)] py-2.5 text-xs text-[#2D2A26] overflow-hidden"
                      >
                        {sortChoices.map((choice) => {
                          const isActive = activeSort === choice.id;
                          return (
                            <button
                              id={`sort-choice-${choice.id}`}
                              key={choice.id}
                              onClick={() => {
                                setActiveSort(choice.id);
                                setIsSortOpen(false);
                              }}
                              className={`w-full text-left py-2 px-4 hover:bg-[#FAF7F5] transition-colors flex items-center justify-between text-[11px] ${
                                isActive ? "bg-[#FAF7F5] font-semibold text-[#D27E72]" : "text-[#6B625B]"
                              }`}
                            >
                              <span>{choice.label}</span>
                              {isActive && <Check className="w-3 h-3 text-[#D27E72]" />}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

            </div>

            {/* MAIN PRODUCT CATALOGUE GRID */}
            <AnimatePresence mode="wait">
              {filteredProducts.length === 0 ? (
                <motion.div
                  key="empty-atelier"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="py-24 text-center select-none space-y-6 max-w-md mx-auto"
                >
                  <div className="w-14 h-14 rounded-full bg-[#FAF7F5] border border-[#F5E9E2] flex items-center justify-center mx-auto text-lg select-none shadow-xs">
                    🌾
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-serif text-[#2D2A26] font-normal">
                      No Matching Masterpieces
                    </h3>
                    <p className="text-xs text-[#6B625B]/80 font-light leading-relaxed">
                      We found zero matching designs matching your specific selection details. Try clearing specifications to view the full boutique catalog.
                    </p>
                  </div>
                  <button
                    onClick={handleResetFilters}
                    className="px-6 py-2.5 bg-[#2D2A26] text-white hover:bg-[#D27E72] text-[10px] font-sans font-bold uppercase tracking-widest rounded-full transition-colors"
                  >
                    Reset Filter Criteria
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="catalogue-grid"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.05,
                      },
                    },
                  }}
                  className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8"
                >
                  {filteredProducts.map((p) => {
                    const isWishlisted = wishlistIds.includes(p.id);

                    return (
                      <motion.div
                        id={`catalogue-product-${p.id}`}
                        key={p.id}
                        variants={{
                          hidden: { opacity: 0, y: 20 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } },
                        }}
                      >
                        <ProductCard
                          product={p}
                          isWishlisted={isWishlisted}
                          onToggleWishlist={() => onToggleWishlist(p)}
                          onQuickView={() => onQuickView(p)}
                          onAddToCart={(size) => onAddToCart(p, size)}
                        />
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

          </main>

        </div>

      </div>

      {/* --- MOBILE FILTER SIDEBAR DRAWER OVERLAY --- */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#2D2A26]/70 backdrop-blur-xs z-[150]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FAF7F5] p-6 shadow-2xl z-[151] flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-6 select-none">
                
                <div className="flex items-center justify-between pb-4 border-b border-[#F5E9E2]">
                  <div>
                    <span className="font-serif text-lg tracking-wider font-normal text-[#D27E72] block">
                      Boutique Filters
                    </span>
                    <span className="text-[8px] text-[#6B625B] font-sans tracking-widest uppercase block mt-0.5">
                      Optimize your Silhouette
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="text-[#2D2A26] hover:bg-[#F5E9E2] p-1.5 rounded-full transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Collections Section */}
                <div className="space-y-2.5">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#C6A664]">Collections</span>
                  <div className="flex flex-col space-y-1">
                    {categories.map((cat) => {
                      const isActive = selectedCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setSelectedCategory(cat.id);
                          }}
                          className={`text-left py-2 px-3 text-[11px] font-sans text-center rounded-xl transition-all border uppercase tracking-wider flex justify-between items-center ${
                            isActive 
                              ? "bg-[#D27E72] border-transparent text-white font-semibold" 
                              : "bg-white border-[#F5E9E2] text-[#6B625B]"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span className={`${isActive ? "text-white/80" : "text-[#6B625B]/40"} text-[9px] font-mono`}>({cat.count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile Availability Section */}
                <div className="space-y-2.5">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#C6A664]">Availability</span>
                  <div className="flex flex-col space-y-2">
                    <label 
                      onClick={() => toggleStock("in")}
                      className="flex items-center space-x-2 text-xs text-[#6B625B] cursor-pointer"
                    >
                      <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${
                        selectedStock.includes("in") ? "bg-[#D27E72] border-transparent text-white" : "border-[#D2A09B]/40 bg-white"
                      }`}>
                        {selectedStock.includes("in") && <Check className="w-2.5 h-2.5" />}
                      </div>
                      <span className="uppercase tracking-wider">In Stock ({stockInCount})</span>
                    </label>

                    <label 
                      onClick={() => toggleStock("out")}
                      className="flex items-center space-x-2 text-xs text-[#6B625B] cursor-pointer"
                    >
                      <div className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${
                        selectedStock.includes("out") ? "bg-[#D27E72] border-transparent text-white" : "border-[#D2A09B]/40 bg-white"
                      }`}>
                        {selectedStock.includes("out") && <Check className="w-2.5 h-2.5" />}
                      </div>
                      <span className="uppercase tracking-wider">Out of Stock ({stockOutCount})</span>
                    </label>
                  </div>
                </div>

                {/* Mobile Price Section */}
                <div className="space-y-2.5">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#C6A664]">Price Segment</span>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full bg-white border border-[#F5E9E2] text-xs font-sans text-[#2D2A26] px-3 py-2 rounded-xl"
                    />
                    <span className="text-xs text-[#6B625B]/40">—</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full bg-white border border-[#F5E9E2] text-xs font-sans text-[#2D2A26] px-3 py-2 rounded-xl"
                    />
                  </div>
                </div>

              </div>

              {/* Mobile reset actions */}
              <div className="pt-6 border-t border-[#F5E9E2] space-y-2 max-w-xs mt-6 select-none">
                <button
                  onClick={handleResetFilters}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 bg-white border border-[#F5E9E2] text-[10px] font-sans font-bold uppercase tracking-wider rounded-xl transition-all text-[#6B625B]/85"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-2.5 bg-[#D27E72] hover:bg-[#C87466] text-white text-[10px] font-sans font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                >
                  View {filteredProducts.length} Results
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
