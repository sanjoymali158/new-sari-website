/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Search, X, ShoppingBag, ArrowRight } from "lucide-react";

import { Product, CartItem, CustomToast, Review } from "./types";
import { PRODUCTS, REVIEWS } from "./data";

// Custom layout components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShopPage from "./components/ShopPage";
import ContactPage from "./components/ContactPage";
import PremiumCategories from "./components/PremiumCategories";
import CategorySection from "./components/CategorySection";
import ProductSection from "./components/ProductSection";
import ProductDetailModal from "./components/ProductDetailModal";
import CartDrawer from "./components/CartDrawer";
import PromoBanner from "./components/PromoBanner";
import AboutBrand from "./components/AboutBrand";
import AtelierStories from "./components/AtelierStories";
import Testimonials from "./components/Testimonials";
import InstagramGallery from "./components/InstagramGallery";
import Footer from "./components/Footer";

export default function App() {
  // Navigation active view (home vs shop)
  const [currentView, setCurrentView] = useState<"home" | "shop" | "contact">("home");

  // Navigation scrolling state tracker
  const [activeSection, setActiveSection] = useState("hero");

  // Core Cart and Wishlist states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);

  // Filter communication
  const [selectedCollectionFilter, setSelectedCollectionFilter] = useState("all");

  // Overlays / Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchOverlayQuery, setSearchOverlayQuery] = useState("");

  // Toast systems
  const [toasts, setToasts] = useState<CustomToast[]>([]);

  const addToast = (message: string, type: "success" | "info" | "error" = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Scroll section tracking (Highlights active menu)
  useEffect(() => {
    const handleScrollTracking = () => {
      const sections = ["hero", "categories", "products", "story", "testimonials"];
      const scrollPos = window.scrollY + 200;

      for (const sect of sections) {
        const checkEl = document.getElementById(sect);
        if (checkEl) {
          const top = checkEl.offsetTop;
          const h = checkEl.offsetHeight;
          if (scrollPos >= top && scrollPos < top + h) {
            setActiveSection(sect);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollTracking);
    return () => window.removeEventListener("scroll", handleScrollTracking);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCategorySelect = (filterValue: string) => {
    setSelectedCollectionFilter(filterValue);
    setCurrentView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
    addToast(`Viewing Category: ${filterValue.toUpperCase()}`, "info");
  };

  // Cart operations
  const handleAddToCart = (product: Product, size: string) => {
    const cartItemId = `${product.id}-${size}`;
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === cartItemId);
      if (exists) {
        addToast(`Quantity increased for ${product.title} (${size})`, "success");
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        addToast(`Added ${product.title} (${size}) to your bag`, "success");
        return [...prev, { id: cartItemId, product, quantity: 1, selectedSize: size }];
      }
    });
  };

  const handleUpdateCartQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    const item = cartItems.find((i) => i.id === cartItemId);
    if (item) {
      addToast(`Removed ${item.product.title} from your bag`, "info");
    }
    setCartItems((prev) => prev.filter((i) => i.id !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const hasIt = prev.includes(product.id);
      if (hasIt) {
        addToast(`Removed ${product.title} from your private Wishlist`, "info");
        return prev.filter((id) => id !== product.id);
      } else {
        addToast(`Saved ${product.title} to your private Wishlist ✦`, "success");
        return [...prev, product.id];
      }
    });
  };

  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  // Overlay search calculations
  const searchResults = PRODUCTS.filter((p) => {
    const query = searchOverlayQuery.toLowerCase().trim();
    if (query === "") return [];
    return (
      p.title.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.fabric.toLowerCase().includes(query)
    );
  });

  return (
    <div className="relative min-h-screen font-sans bg-[#FAF7F5] selection:bg-[#D27E72]/15 selection:text-[#2D2A26]">
      
      {/* 1. Transparent Sticky Glassmorphism Header */}
      <Navbar
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
        wishlistCount={wishlistIds.length}
        onWishlistOpen={() => setIsWishlistOpen(true)}
        onSearchOpen={() => setIsSearchOpen(true)}
        activeSection={activeSection}
        onSectionScroll={handleScrollToSection}
        selectedCategory={selectedCollectionFilter}
        onCategorySelect={handleCategorySelect}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <AnimatePresence mode="wait">
        {currentView === "home" ? (
          <motion.div
            key="home-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {/* 2. Campaign Hero Presentation */}
            <Hero onShopClick={() => handleCategorySelect("all")} />

            {/* Premium Luxury Categories Shop Section */}
            <PremiumCategories
              onCategorySelect={handleCategorySelect}
              activeCategory={selectedCollectionFilter}
            />

            {/* 3. Featured Best Sellers Sliding Atelier Showcase */}
            <CategorySection
              onCategorySelect={handleCategorySelect}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />

            {/* 4. Best Seller Main Product Showcase Grid */}
            <ProductSection
              products={PRODUCTS}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={handleAddToCart}
              selectedCollectionFilter={selectedCollectionFilter}
              onCollectionFilterChange={setSelectedCollectionFilter}
            />

            {/* 5. Promotional Solstice campaigns banner */}
            <PromoBanner onPromoClick={() => handleCategorySelect("suits")} />

            {/* Modern auto-playing lookbook stories reels */}
            <AtelierStories
              onQuickView={(p) => setQuickViewProduct(p)}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />

            {/* 6. Brand Storytelling Section */}
            <AboutBrand />

            {/* 7. Testimonials Review Journals */}
            <Testimonials
              initialReviews={reviews}
              onAddReview={handleAddReview}
              onAddToast={addToast}
            />

            {/* 8. Instagram style visuals grid */}
            <InstagramGallery />
          </motion.div>
        ) : currentView === "shop" ? (
          <motion.div
            key="shop-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ShopPage
              initialCategory={selectedCollectionFilter}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={handleAddToCart}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          </motion.div>
        ) : (
          <motion.div
            key="contact-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ContactPage onAddToast={addToast} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. Shoppers Footer panels */}
      <Footer onSectionScroll={handleScrollToSection} onAddToast={addToast} />

      {/* --- DRAWERS AND OVERLAYS --- */}

      {/* A. Quick View Product Dialog */}
      <ProductDetailModal
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={() => quickViewProduct && handleToggleWishlist(quickViewProduct)}
      />

      {/* B. Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onAddToast={addToast}
      />

      {/* C. Bespoke Wishlist Dialog Overlay */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div id="wishlist-overlay-root" className="fixed inset-0 z-110 overflow-hidden">
            <motion.div
              id="wishlist-overlay-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 bg-[#2D2A26]"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                id="wishlist-overlay-dialog"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.35 }}
                className="w-screen max-w-md bg-bg-luxe shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="px-6 py-5 border-b border-border-luxe flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-heading-luxe">
                      <Heart className="w-5 h-5 text-gold-luxe fill-current" />
                      <span className="font-serif text-lg tracking-wide uppercase">
                        Your Atelier Wishlist
                      </span>
                    </div>
                    <button
                      id="close-wish-overlay-btn"
                      onClick={() => setIsWishlistOpen(false)}
                      className="text-text-luxe hover:text-heading-luxe p-1"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Wishlist listing products */}
                  <div className="p-6 overflow-y-auto max-h-[75vh] space-y-4">
                    {wishlistIds.length === 0 ? (
                      <div className="py-12 text-center">
                        <span className="text-3xl block mb-3">🤍</span>
                        <h4 className="text-sm font-serif text-heading-luxe font-light">
                          Wishlist is currently vacant
                        </h4>
                        <p className="text-[11px] text-text-luxe/80 mt-1 pb-6 font-light">
                          Select the heart icon on standard cards to save your styling inspirations.
                        </p>
                      </div>
                    ) : (
                      PRODUCTS.filter((p) => wishlistIds.includes(p.id)).map((p) => (
                        <div
                          id={`wish-item-row-${p.id}`}
                          key={p.id}
                          className="flex items-center space-x-4 p-3 rounded-2xl bg-[#F5E9E2]/30 border border-border-luxe/30"
                        >
                          <div className="w-14 h-18 rounded-lg overflow-hidden shrink-0">
                            <img
                              src={p.image}
                              alt={p.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-grow min-w-0">
                            <h5 className="text-xs font-serif font-light text-heading-luxe truncate">
                              {p.title}
                            </h5>
                            <span className="text-[11px] font-sans font-medium text-heading-luxe mt-1 block">
                              ${p.price.toFixed(2)}
                            </span>
                          </div>

                          <div className="flex flex-col items-end space-y-2">
                            <button
                              id={`wish-buy-btn-${p.id}`}
                              onClick={() => {
                                handleAddToCart(p, p.sizes[0] || "M");
                                setIsWishlistOpen(false);
                              }}
                              className="px-3.5 py-1.5 bg-gold-luxe hover:bg-heading-luxe text-[#FFF8F3] text-[9px] font-sans uppercase tracking-widest rounded-full transition-all cursor-pointer"
                            >
                              Add Set
                            </button>
                            
                            <button
                              id={`wish-del-btn-${p.id}`}
                              onClick={() => handleToggleWishlist(p)}
                              className="text-[10px] text-text-luxe/50 hover:text-red-500 font-sans uppercase tracking-[0.05em] transition-colors"
                            >
                              Relinquish
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="p-6 border-t border-border-luxe bg-card-luxe/20 text-center">
                  <button
                    id="wishlist-continue-shop-btn"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      handleScrollToSection("products");
                    }}
                    className="w-full py-3 bg-heading-luxe hover:bg-gold-luxe text-[#FFF8F3] text-xs font-sans uppercase tracking-widest rounded-full transition-all"
                  >
                    View All Storefront Pieces
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* D. Full-screen Immersive Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            id="search-full-overlay-root"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-130 bg-bg-luxe/95 backdrop-blur-xl flex flex-col items-center justify-start p-6 md:p-12 overflow-y-auto"
          >
            {/* Close Cross pin */}
            <button
              id="close-search-overlay-btn"
              onClick={() => {
                setIsSearchOpen(false);
                setSearchOverlayQuery("");
              }}
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-heading-luxe text-[#FFF8F3] hover:bg-gold-luxe flex items-center justify-center transition-all cursor-pointer"
              aria-label="Exit search"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full max-w-2xl mt-12 text-center">
              <span className="text-[10px] font-sans tracking-[0.3em] text-gold-luxe block uppercase mb-3">
                g l o b a l &nbsp; f i n d e r
              </span>
              <h3 className="text-3xl font-serif text-heading-luxe font-light mb-8">
                Explore the Atelier Gallery
              </h3>

              <div className="relative border-b-2 border-border-luxe pb-3">
                <Search className="absolute left-2 top-11/12 -translate-y-1/2 w-5 h-5 text-gold-luxe" />
                <input
                  id="global-overlay-search-input"
                  type="text"
                  autoFocus
                  value={searchOverlayQuery}
                  onChange={(e) => setSearchOverlayQuery(e.target.value)}
                  placeholder="Type to locate kurtis, co-ords, silks, fabrics..."
                  className="w-full pl-10 pr-4 bg-transparent text-xl md:text-2xl font-serif tracking-wide text-heading-luxe placeholder:text-text-luxe/40 border-0 focus:ring-0 focus:outline-hidden"
                />
              </div>

              {/* Suggestions items */}
              <div className="mt-4 flex flex-wrap gap-2.5 justify-center">
                <span className="text-[10px] uppercase font-sans tracking-wider text-text-luxe mr-1.5 self-center">
                  Quick Styles:
                </span>
                {["Linen", "Gold", "Silk", "Anarkali", "Rosewood"].map((styleTag) => (
                  <button
                    id={`tag-search-btn-${styleTag}`}
                    key={styleTag}
                    onClick={() => setSearchOverlayQuery(styleTag)}
                    className="px-3.5 py-1 bg-card-luxe text-heading-luxe rounded-full text-[10px] font-sans uppercase tracking-wider border border-border-luxe/60 hover:border-gold-luxe hover:bg-[#FFF8F3] transition-all cursor-pointer"
                  >
                    {styleTag}
                  </button>
                ))}
              </div>

              {/* Real-time search index listing outputs */}
              <div className="mt-12 text-left space-y-4">
                {searchOverlayQuery.trim() !== "" && (
                  <span className="text-xs uppercase font-sans tracking-widest text-text-luxe/80 block mb-2">
                    Located Outcomes ({searchResults.length} pieces):
                  </span>
                )}

                {searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[50vh] overflow-y-auto pr-2">
                    {searchResults.map((p) => (
                      <div
                        id={`search-res-${p.id}`}
                        key={p.id}
                        onClick={() => {
                          setQuickViewProduct(p);
                          setIsSearchOpen(false);
                          setSearchOverlayQuery("");
                        }}
                        className="flex items-center space-x-4 p-3 bg-[#F5E9E2]/30 border border-border-luxe/30 rounded-2xl hover:border-gold-luxe/50 hover:bg-[#FFF8F3] transition-all cursor-pointer"
                      >
                        <div className="w-12 h-16 rounded-lg overflow-hidden shrink-0 bg-card-luxe/40">
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-xs font-serif font-medium text-heading-luxe">
                            {p.title}
                          </h4>
                          <span className="text-[10px] text-text-luxe font-sans uppercase tracking-[0.05em] block">
                            {p.category} | {p.fabric}
                          </span>
                          <span className="text-xs font-sans text-gold-luxe font-semibold mt-1 block">
                            ${p.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : searchOverlayQuery.trim() !== "" ? (
                  <div className="text-center py-10 font-light font-serif text-text-luxe italic">
                    No garments matching "{searchOverlayQuery}" located in the active archives.
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* E. Custom Floatable Toast Containers */}
      <div id="toasts-anchor-portal" className="fixed bottom-6 right-6 z-150 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              id={toast.id}
              key={toast.id}
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: -20, opacity: 0 }}
              className={`p-4 rounded-2xl border shadow-xl flex items-center justify-between text-xs font-sans tracking-wide pointer-events-auto ${
                toast.type === "success"
                  ? "bg-[#2D2A26] border-gold-luxe/30 text-[#FFF8F3]"
                  : toast.type === "error"
                  ? "bg-red-950 border-red-500/30 text-red-50"
                  : "bg-[#F5E9E2] border-border-luxe text-[#2D2A26]"
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-base">
                  {toast.type === "success" ? "✦" : toast.type === "error" ? "✖" : "⚙"}
                </span>
                <span className="leading-relaxed">{toast.message}</span>
              </div>
              <button
                id={`dismiss-${toast.id}`}
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="ml-3 text-[10px] underline font-medium cursor-pointer"
              >
                Dismiss
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
