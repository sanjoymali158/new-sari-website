/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, Check } from "lucide-react";
import { Product } from "../types";
import ProductCard from "./ProductCard";

interface ProductSectionProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  selectedCollectionFilter: string;
  onCollectionFilterChange: (filter: string) => void;
}

export default function ProductSection({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  selectedCollectionFilter,
  onCollectionFilterChange,
}: ProductSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<"featured" | "low-high" | "high-low" | "top-rated">("featured");
  const [activeFabricFilter, setActiveFabricFilter] = useState<string>("all");
  const [showFiltersDropdown, setShowFiltersDropdown] = useState(false);

  // Extract all unique fabrics for boutique filtering
  const fabrics = useMemo(() => {
    const allFabrics = products.map((p) => p.fabric);
    const unique = new Set<string>();
    allFabrics.forEach((f) => {
      if (f.toLowerCase().includes("silk")) unique.add("Silk");
      if (f.toLowerCase().includes("linen")) unique.add("Linen");
      if (f.toLowerCase().includes("cotton")) unique.add("Cotton");
      if (f.toLowerCase().includes("organza")) unique.add("Organza");
    });
    return Array.from(unique);
  }, [products]);

  // Combined Searching, Sorting, and Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Collection/Category Filter
    if (selectedCollectionFilter !== "all") {
      if (selectedCollectionFilter === "bestsellers") {
        result = result.filter((p) => p.isBestSeller);
      } else {
        result = result.filter(
          (p) =>
            p.collection === selectedCollectionFilter ||
            p.category.toLowerCase().replace(/\s+set/g, "").includes(selectedCollectionFilter.replace(/\s+set/g, ""))
        );
      }
    }

    // 2. Fabric Type Filter (Bespoke Luxury Accent Filter)
    if (activeFabricFilter !== "all") {
      result = result.filter((p) =>
        p.fabric.toLowerCase().includes(activeFabricFilter.toLowerCase())
      );
    }

    // 3. Main Search query input
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.subtitle.toLowerCase().includes(query) ||
          p.fabric.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // 4. Sorting logic
    if (sortOption === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "top-rated") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCollectionFilter, activeFabricFilter, searchQuery, sortOption]);

  const collectionTabs = [
    { value: "all", label: "All Pieces" },
    { value: "co-ords", label: "Co-ord Set" },
    { value: "palazzo", label: "Palazzo Set" },
    { value: "sharara", label: "Sharara Set" },
    { value: "suits", label: "Suit Set" },
    { value: "bestsellers", label: "Best Sellers" },
  ];

  const handleResetFilters = () => {
    setSearchQuery("");
    onCollectionFilterChange("all");
    setActiveFabricFilter("all");
    setSortOption("featured");
  };

  return (
    <section id="products" className="py-24 bg-[#FFF8F3] border-t border-border-luxe">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.35em] text-gold-luxe block mb-3">
            t h e &nbsp; s i g n a t u r e &nbsp; c o l l e c t i o n
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-heading-luxe tracking-wide font-light leading-tight">
            Atelier Signature Chronicles
          </h2>
          <div className="w-14 h-[1.5px] bg-[#D27E72] mx-auto my-5 opacity-80" />
          <p className="text-xs md:text-sm text-text-luxe font-light leading-relaxed max-w-lg mx-auto">
            Experience the texture of premium linen, handcrafted mulmul silk, and royal festive Anarkalis. Refine, filter, and discover your signature outline below.
          </p>
        </div>

        {/* Toolbar & Filter Tabs */}
        <div className="flex flex-col space-y-4 mb-8">
          
          {/* Main Collection Tabs (Desktop horizontal scroll list) */}
          <div className="flex items-center justify-between border-b border-border-luxe/50 pb-3 overflow-x-auto scrollbar-none gap-4">
            <div className="flex space-x-6 shrink-0">
              {collectionTabs.map((tab) => {
                const isActive = selectedCollectionFilter === tab.value;
                return (
                  <button
                    id={`filter-tab-${tab.value}`}
                    key={tab.value}
                    onClick={() => {
                      onCollectionFilterChange(tab.value);
                      setActiveFabricFilter("all"); // Reset secondary filter on category shift
                    }}
                    className={`relative pb-3 text-xs uppercase tracking-[0.18em] font-sans transition-all duration-300 cursor-pointer focus:outline-hidden ${
                      isActive
                        ? "text-heading-luxe font-medium text-gold-luxe"
                        : "text-text-luxe/65 hover:text-heading-luxe"
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeFilterUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-luxe"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick Action Controls toggles */}
            <div className="flex items-center shrink-0">
              {/* Filter Drawer Toggle */}
              <button
                id="toggle-refined-filters"
                onClick={() => setShowFiltersDropdown(!showFiltersDropdown)}
                className={`flex items-center space-x-2 px-5 py-2.5 border rounded-full text-xs font-sans font-medium tracking-[0.1em] transition-all cursor-pointer focus:outline-hidden ${
                  showFiltersDropdown
                    ? "bg-[#D27E72] text-[#FFF8F3] border-transparent"
                    : "bg-transparent border-border-luxe text-heading-luxe hover:border-[#D27E72]/80 hover:text-[#D27E72]"
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Refine</span>
              </button>
            </div>
          </div>

          {/* Refined Filters Overlay Container */}
          <AnimatePresence>
            {showFiltersDropdown && (
              <motion.div
                id="refined-filters-dropdown"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden border border-border-luxe/40 rounded-3xl bg-card-luxe/20 p-6 flex flex-col md:flex-row gap-6 md:items-center justify-between"
              >
                {/* Visual Direct Text Search */}
                <div className="relative flex-grow max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-luxe/60" />
                  <input
                    id="refined-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search fabric details, cuts, colors..."
                    className="w-full pl-12 pr-4 py-2.5 bg-[#FFF8F3] border border-border-luxe/60 rounded-full text-xs font-sans text-heading-luxe placeholder:text-text-luxe/50 focus:outline-hidden focus:border-gold-luxe"
                  />
                </div>

                {/* Fabric Material filter chips */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] uppercase font-sans tracking-[0.15em] text-text-luxe">
                    Fabric Texture:
                  </span>
                  <button
                    id="fabric-filter-all"
                    onClick={() => setActiveFabricFilter("all")}
                    className={`px-3 py-1 text-[10px] uppercase tracking-wider font-sans rounded-full border transition-all cursor-pointer ${
                      activeFabricFilter === "all"
                        ? "bg-gold-luxe border-gold-luxe text-[#FFF8F3]"
                        : "bg-transparent border-border-luxe text-text-luxe hover:border-gold-luxe"
                    }`}
                  >
                    All Textures
                  </button>
                  {fabrics.map((mat) => {
                    const isActive = activeFabricFilter.toLowerCase() === mat.toLowerCase();
                    return (
                      <button
                        id={`fabric-filter-${mat.toLowerCase()}`}
                        key={mat}
                        onClick={() => setActiveFabricFilter(mat)}
                        className={`px-3 py-1 text-[10px] uppercase tracking-wider font-sans rounded-full border transition-all cursor-pointer ${
                          isActive
                            ? "bg-gold-luxe border-gold-luxe text-[#FFF8F3]"
                            : "bg-transparent border-border-luxe text-text-luxe hover:border-gold-luxe"
                        }`}
                      >
                        {mat}
                      </button>
                    );
                  })}
                </div>

                {/* Reset button indicators */}
                {(searchQuery || selectedCollectionFilter !== "all" || activeFabricFilter !== "all") && (
                  <button
                    id="reset-all-filters-btn"
                    onClick={handleResetFilters}
                    className="text-xs text-gold-luxe hover:underline font-sans tracking-[0.05em] self-start md:self-auto cursor-pointer focus:outline-hidden"
                  >
                    Reset Active Refiners
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Filter Info line */}
        <div className="mb-6 flex items-center justify-between text-xs text-text-luxe font-light">
          <span>
            Displaying <strong className="font-semibold text-heading-luxe">{filteredProducts.length}</strong> luxurious pieces
          </span>
          {selectedCollectionFilter !== "all" && (
            <span className="bg-[#E8CFC3]/30 px-3 py-1 rounded-full text-[10px] uppercase font-sans tracking-widest text-[#2D2A26] flex items-center gap-1">
              <Check className="w-3 h-3 text-[#C6A664]" />
              Collection: {selectedCollectionFilter}
            </span>
          )}
        </div>

        {/* Empty Search Result Fallbacks */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center rounded-3xl bg-card-luxe/15 border border-dashed border-border-luxe/50 max-w-xl mx-auto">
            <span className="text-4xl block mb-4">🪡</span>
            <h3 className="text-xl font-serif font-light text-heading-luxe mb-2">
              No matching pieces located
            </h3>
            <p className="text-xs text-text-luxe max-w-md mx-auto mb-6 px-4">
              Our artisanal collection is curated in limited batches. Try removing refinements, or explore a different collection group.
            </p>
            <button
              id="empty-reset-filters-btn"
              onClick={handleResetFilters}
              className="px-6 py-2 bg-heading-luxe hover:bg-gold-luxe text-[#FFF8F3] text-xs font-sans uppercase tracking-widest rounded-full transition-all focus:outline-hidden cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid with smooth motion exits and entry layouts */
          <motion.div
            id="products-main-grid"
            layout
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8"
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="h-full"
                >
                  <ProductCard
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={() => onToggleWishlist(product)}
                    onQuickView={() => onQuickView(product)}
                    onAddToCart={(size) => onAddToCart(product, size)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
