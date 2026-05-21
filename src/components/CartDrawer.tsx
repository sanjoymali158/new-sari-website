/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Gift, Percent, CreditCard } from "lucide-react";
import { CartItem, Product } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newTotal: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onAddToast: (msg: string, type: "success" | "info" | "error") => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onAddToast,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");
  const [giftWrapping, setGiftWrapping] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout" | "confirmed">("cart");

  // Shipping details state
  const [shipperName, setShipperName] = useState("");
  const [shipperAddress, setShipperAddress] = useState("");
  const [shipperCity, setShipperCity] = useState("");
  const [shipperPhone, setShipperPhone] = useState("");

  const itemSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const giftWrappingCost = giftWrapping ? 5.0 : 0.0;
  const promoDiscount = itemSubtotal * (discountPercent / 100);
  const shippingFee = itemSubtotal > 150 || itemSubtotal === 0 ? 0.0 : 15.0;
  const estimatedTax = (itemSubtotal - promoDiscount) * 0.05; // 5% luxury gst mockup
  const finalTotal = itemSubtotal - promoDiscount + giftWrappingCost + shippingFee + estimatedTax;

  const handleApplyPromo = () => {
    const code = promoCode.toUpperCase().trim();
    if (code === "LUXE10") {
      setDiscountPercent(10);
      setAppliedPromo("LUXE10 (10% Off)");
      setPromoCode("");
      onAddToast("Elegant Code Completed: 10% Off applied!", "success");
    } else if (code === "WELCOME") {
      setDiscountPercent(15);
      setAppliedPromo("WELCOME (15% Off)");
      setPromoCode("");
      onAddToast("Warm welcome: 15% discount applied!", "success");
    } else {
      onAddToast("Boutique Code Invalid. Try 'LUXE10'", "error");
    }
  };

  const handleMockCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shipperName || !shipperAddress || !shipperCity || !shipperPhone) {
      onAddToast("Please complete all shipping columns", "error");
      return;
    }
    setCheckoutStep("confirmed");
    onAddToast("Congratulations! Order registered successfully.", "success");
  };

  const handleOrderReset = () => {
    onClearCart();
    setCheckoutStep("cart");
    setGiftWrapping(false);
    setDiscountPercent(0);
    setAppliedPromo("");
    setShipperName("");
    setShipperAddress("");
    setShipperCity("");
    setShipperPhone("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="cart-drawer-root" className="fixed inset-0 z-110 overflow-hidden">
          {/* Backdrop screen lock mask */}
          <motion.div
            id="cart-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2D2A26]"
          />

          {/* Drawer Wrapper */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              id="cart-drawer-dialog"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="w-screen max-w-md bg-bg-luxe shadow-xl flex flex-col justify-between"
            >
              
              {/* Drawer Header Panel */}
              <div className="px-6 py-5 border-b border-border-luxe flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <ShoppingBag className="w-5 h-5 text-heading-luxe stroke-[1.5]" />
                  <span className="font-serif text-lg tracking-wide text-heading-luxe font-light">
                    {checkoutStep === "cart"
                      ? "Your Shopping Bag"
                      : checkoutStep === "checkout"
                      ? "Luxury Dispatch Checkout"
                      : "Purchase Confirmed"}
                  </span>
                  <span className="text-[10px] font-mono bg-card-luxe px-2 py-0.5 rounded-md">
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)} Items
                  </span>
                </div>

                <button
                  id="close-cart-btn"
                  onClick={onClose}
                  className="text-text-luxe hover:text-heading-luxe p-1 cursor-pointer"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Drawer Reactive Body Panels */}
              {cartItems.length === 0 && checkoutStep !== "confirmed" ? (
                /* Empty Cart State */
                <div className="flex-grow flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-4xl block mb-4 filter grayscale opacity-80">🛍️</span>
                  <h4 className="text-lg font-serif font-light text-heading-luxe mb-2">
                    Your shopping bag is empty
                  </h4>
                  <p className="text-xs text-text-luxe/80 max-w-xs leading-relaxed mb-8 font-light">
                    Browse our handcrafted kurtis and luxury co-ord sets to start filling your boutique box.
                  </p>
                  <button
                    id="cart-empty-continuation-btn"
                    onClick={onClose}
                    className="px-8 py-3 bg-heading-luxe hover:bg-gold-luxe text-[#FFF8F3] text-xs font-sans tracking-widest uppercase rounded-full transition-all cursor-pointer focus:outline-hidden"
                  >
                    Continue Styling
                  </button>
                </div>
              ) : checkoutStep === "cart" ? (
                /* CART LIST VIEW */
                <div className="flex-grow overflow-y-auto p-6 space-y-5">
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <motion.div
                        id={`cart-item-row-${item.id}`}
                        key={item.id}
                        layout
                        className="flex items-start space-x-4 p-4 rounded-2xl bg-[#F5E9E2]/35 border border-border-luxe/30"
                      >
                        {/* Thumbnail */}
                        <div className="w-16 h-20 rounded-xl overflow-hidden bg-card-luxe shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>

                        {/* Title, sizes, adjustments, subtotals */}
                        <div className="flex-grow flex flex-col justify-between h-20">
                          <div>
                            <div className="flex justify-between items-start">
                              <h5 className="text-xs font-serif font-light text-heading-luxe tracking-wide line-clamp-1 pr-2">
                                {item.product.title}
                              </h5>
                              <button
                                id={`trash-cart-item-${item.id}`}
                                onClick={() => onRemoveItem(item.id)}
                                className="text-text-luxe/40 hover:text-red-500 transition-all cursor-pointer p-0.5"
                                title="Delete item"
                              >
                                <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                              </button>
                            </div>
                            
                            <span className="text-[10px] text-gold-luxe uppercase font-sans tracking-widest block mt-0.5">
                              Size: {item.selectedSize}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            {/* Quantity Controllers */}
                            <div className="flex items-center space-x-2.5 bg-bg-luxe border border-border-luxe/40 rounded-full px-2.5 py-1">
                              <button
                                id={`cart-minus-${item.id}`}
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="text-text-luxe hover:text-heading-luxe"
                                aria-label="Subtract"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-sans font-medium text-heading-luxe">
                                {item.quantity}
                              </span>
                              <button
                                id={`cart-plus-${item.id}`}
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="text-text-luxe hover:text-heading-luxe"
                                aria-label="Add"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Aggregated Price */}
                            <span className="text-xs font-serif font-semibold text-heading-luxe">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Gift Wrapping Toggle Accent */}
                  <div className="mt-6 p-4 rounded-2xl bg-gold-luxe/5 border border-gold-luxe/20 flex items-start space-x-3.5">
                    <Gift className="w-5 h-5 text-gold-luxe shrink-0 mt-0.5" />
                    <div className="flex-grow">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-sans font-medium text-heading-luxe uppercase tracking-wider">
                          Premium Gift Box Wrapping
                        </span>
                        <input
                          id="gift-wrapping-toggle"
                          type="checkbox"
                          checked={giftWrapping}
                          onChange={(e) => setGiftWrapping(e.target.checked)}
                          className="w-4 h-4 text-gold-luxe focus:ring-0 rounded-sm cursor-pointer accent-[#C6A664]"
                        />
                      </div>
                      <p className="text-[10px] font-sans text-text-luxe/85 mt-1 leading-relaxed">
                        Wrap in soft cream craft tissue paper, wax seal, satin tape, and a personalized notes envelope (+$5.00).
                      </p>
                    </div>
                  </div>

                  {/* Promo Input System */}
                  <div className="pt-6 border-t border-border-luxe/40 space-y-2">
                    <span className="text-[10px] uppercase font-sans tracking-widest text-heading-luxe font-medium block">
                      Promotion Offer Code:
                    </span>
                    <div className="flex space-x-2">
                      <div className="relative flex-grow">
                        <Percent className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-luxe/60" />
                        <input
                          id="promo-code-input"
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Try 'LUXE10' or 'WELCOME'"
                          className="w-full pl-9 pr-3 py-2 bg-transparent border border-border-luxe/60 rounded-full text-xs font-sans text-heading-luxe placeholder:text-text-luxe/50 focus:outline-hidden focus:border-gold-luxe uppercase"
                        />
                      </div>
                      
                      <button
                        id="promo-code-apply-btn"
                        onClick={handleApplyPromo}
                        className="px-5 py-2 bg-heading-luxe hover:bg-gold-luxe text-[#FFF8F3] text-[10px] font-sans uppercase tracking-widest rounded-full transition-all cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {appliedPromo && (
                      <span className="text-[10px] font-sans text-green-600 font-medium block">
                        ✓ Active coupon: {appliedPromo}
                      </span>
                    )}
                  </div>
                </div>
              ) : checkoutStep === "checkout" ? (
                /* BRANDED CHECKOUT FORM */
                <form onSubmit={handleMockCheckoutSubmit} className="flex-grow overflow-y-auto p-6 space-y-5">
                  <div className="p-4 rounded-xl bg-card-luxe/20 border border-border-luxe/40 mb-3">
                    <span className="text-[10px] uppercase font-sans tracking-widest text-gold-luxe font-medium block mb-1">
                      Purchase Summary
                    </span>
                    <span className="text-xl font-serif text-heading-luxe block font-light">
                      Grand Total: ${finalTotal.toFixed(2)}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-heading-luxe font-medium block pb-2 border-b border-border-luxe/40">
                    Boutique Dispatch Details
                  </span>

                  {/* Shipper Column Forms */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                        Recipient Name
                      </label>
                      <input
                        id="checkout-name-input"
                        type="text"
                        required
                        value={shipperName}
                        onChange={(e) => setShipperName(e.target.value)}
                        placeholder="e.g. Priadora Sharma"
                        className="w-full px-4 py-2 bg-[#FFF8F3]/60 border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                        Delivery Street Address
                      </label>
                      <input
                        id="checkout-address-input"
                        type="text"
                        required
                        value={shipperAddress}
                        onChange={(e) => setShipperAddress(e.target.value)}
                        placeholder="e.g. 52B, Amrita Shergil Marg"
                        className="w-full px-4 py-2 bg-[#FFF8F3]/60 border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                          City / State
                        </label>
                        <input
                          id="checkout-city-input"
                          type="text"
                          required
                          value={shipperCity}
                          onChange={(e) => setShipperCity(e.target.value)}
                          placeholder="e.g. New Delhi"
                          className="w-full px-4 py-2 bg-[#FFF8F3]/60 border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-sans tracking-wider text-text-luxe block mb-1">
                          Contact Number
                        </label>
                        <input
                          id="checkout-phone-input"
                          type="text"
                          required
                          value={shipperPhone}
                          onChange={(e) => setShipperPhone(e.target.value)}
                          placeholder="e.g. +91 98123 45678"
                          className="w-full px-4 py-2 bg-[#FFF8F3]/60 border border-border-luxe rounded-xl text-xs font-sans text-heading-luxe focus:outline-hidden focus:border-gold-luxe"
                        />
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-heading-luxe font-medium block pt-4 pb-2 border-b border-border-luxe/40">
                    Secure Payment Gateway
                  </span>

                  {/* Mock checkout payment cards options */}
                  <div className="space-y-2.5">
                    <label className="border border-gold-luxe/30 bg-gold-luxe/5 rounded-2xl p-4 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-4 h-4 text-gold-luxe" />
                        <div>
                          <span className="text-xs font-sans font-medium text-heading-luxe block">
                            Debit / Credit Card
                          </span>
                          <span className="text-[9px] text-text-luxe block font-light">
                            Secured via SaashLuxe Pay
                          </span>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payment_chan"
                        defaultChecked
                        className="w-4 h-4 accent-gold-luxe cursor-pointer"
                      />
                    </label>

                    <label className="border border-border-luxe/50 rounded-2xl p-4 flex items-center justify-between opacity-75 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs">💰</span>
                        <div>
                          <span className="text-xs font-sans font-medium text-heading-luxe block">
                            UPI (GPay / PhonePe)
                          </span>
                          <span className="text-[9px] text-text-luxe block font-light">
                            Instant QR or address authentication
                          </span>
                        </div>
                      </div>
                      <input type="radio" name="payment_chan" className="w-4 h-4 accent-gold-luxe cursor-pointer" />
                    </label>
                  </div>

                  {/* Toggle Back buttons */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      id="checkout-abort-btn"
                      type="button"
                      onClick={() => setCheckoutStep("cart")}
                      className="text-xs text-text-luxe hover:text-heading-luxe underline font-sans"
                    >
                      Back to Shopping Bag
                    </button>
                  </div>
                </form>
              ) : (
                /* ORDER CONFIRMED ANIMATION PANEL */
                <div className="flex-grow overflow-y-auto p-8 flex flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-20 h-20 rounded-full bg-gold-luxe/10 flex items-center justify-center text-gold-luxe mb-6 text-2xl"
                  >
                    ✦
                  </motion.div>

                  <h4 className="text-2xl font-serif font-light text-heading-luxe mb-3">
                    Order Registered!
                  </h4>
                  
                  <p className="text-xs text-text-luxe max-w-xs leading-relaxed mb-6 font-light">
                    Thank you for shopping at <strong className="font-semibold">Saash Luxe</strong>. Our tailors have received your dimensions and are preparing your collection.
                  </p>

                  <div className="w-full bg-[#F5E9E2]/30 border border-border-luxe/40 rounded-2xl p-5 mb-8 text-left space-y-2">
                    <span className="text-[10px] uppercase font-sans tracking-widest text-[#2D2A26] font-semibold block mb-2 text-center">
                      Shipping to:
                    </span>
                    <span className="text-xs font-sans block text-heading-luxe">
                      <strong>Name:</strong> {shipperName}
                    </span>
                    <span className="text-xs font-sans block text-heading-luxe leading-relaxed">
                      <strong>Address:</strong> {shipperAddress}, {shipperCity}
                    </span>
                    <span className="text-xs font-sans block text-heading-luxe">
                      <strong>Phone:</strong> {shipperPhone}
                    </span>
                    <span className="text-xs font-sans block text-heading-luxe mt-2 pt-2 border-t border-border-luxe/30">
                      <strong>Shipment Delivery:</strong> Estimated within 4-6 business days.
                    </span>
                  </div>

                  <button
                    id="finish-checkout-btn"
                    onClick={handleOrderReset}
                    className="w-full py-3.5 bg-heading-luxe hover:bg-gold-luxe text-[#FFF8F3] text-xs font-sans uppercase tracking-widest rounded-full transition-all focus:outline-hidden cursor-pointer"
                  >
                    Continue Journey
                  </button>
                </div>
              )}

              {/* Drawer Footer calculations (Visible on Cart and Checkout phases) */}
              {cartItems.length > 0 && checkoutStep !== "confirmed" && (
                <div className="p-6 border-t border-border-luxe bg-[#F5E9E2]/25 space-y-4">
                  
                  {/* Ledger lines */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-xs text-text-luxe">
                      <span className="font-light">Items Subtotal</span>
                      <span className="font-medium text-heading-luxe">${itemSubtotal.toFixed(2)}</span>
                    </div>

                    {discountPercent > 0 && (
                      <div className="flex justify-between text-xs text-green-600 font-medium animate-pulse">
                        <span>Boutique Markdown Discount</span>
                        <span>-${promoDiscount.toFixed(2)}</span>
                      </div>
                    )}

                    {giftWrapping && (
                      <div className="flex justify-between text-xs text-text-luxe">
                        <span className="font-light">Luxury Wrapping Trims</span>
                        <span className="font-medium text-heading-luxe">+${giftWrappingCost.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-xs text-text-luxe">
                      <span className="font-light">Premium Dispatch Shipping</span>
                      <span className="font-medium text-heading-luxe">
                        {shippingFee === 0 ? "Complimentary" : `$${shippingFee.toFixed(2)}`}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs text-text-luxe pb-2.5 border-b border-border-luxe/30">
                      <span className="font-light">Estimated Luxury Tax (GST)</span>
                      <span className="font-medium text-heading-luxe">+${estimatedTax.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between items-baseline pt-1">
                      <span className="text-sm font-sans font-medium uppercase tracking-wide text-heading-luxe">
                        Final Total
                      </span>
                      <span className="text-xl font-serif font-semibold text-heading-luxe">
                        ${finalTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Primary Footer Checkout Buttons */}
                  {checkoutStep === "cart" ? (
                    <button
                      id="procced-to-checkout"
                      onClick={() => setCheckoutStep("checkout")}
                      className="w-full flex items-center justify-center space-x-3 py-4 bg-heading-luxe hover:bg-gold-luxe text-[#FFF8F3] font-sans text-xs tracking-widest font-semibold uppercase rounded-full shadow-lg transition-all duration-300 cursor-pointer focus:outline-hidden"
                    >
                      <span>Proceed To Dispatch</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                  ) : (
                    <button
                      id="submit-checkout-form"
                      onClick={handleMockCheckoutSubmit}
                      className="w-full flex items-center justify-center space-x-3 py-4 bg-gold-luxe hover:bg-heading-luxe text-[#FFF8F3] font-sans text-xs tracking-widest font-semibold uppercase rounded-full shadow-lg transition-all duration-300 cursor-pointer focus:outline-hidden"
                    >
                      <span>Authorize Payment & Dispatch</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                  )}

                  <span className="text-[9px] font-sans text-text-luxe/70 text-center block leading-relaxed">
                    By confirming, you agree to Saash Luxe premium tailoring terms. All standard pieces are backed by complimentary 30-day returns.
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
