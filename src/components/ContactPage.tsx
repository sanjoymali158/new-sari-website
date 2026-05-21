/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, User, ChevronRight } from "lucide-react";

interface ContactPageProps {
  onAddToast: (message: string, type: "success" | "info" | "error") => void;
}

export default function ContactPage({ onAddToast }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onAddToast("Please fill in all required fields.", "error");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsSubmitSuccessful(true);
      onAddToast("Thank you. Your inquiry has been received at our Atelier.", "success");
    }, 1200);
  };

  return (
    <div className="relative min-h-[90vh] bg-[#FAF7F5] pt-12 pb-24 font-sans text-[#2D2A26] selection:bg-[#D27E72]/15 selection:text-[#2D2A26]">
      {/* Soft background light */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#C6A664]/4 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[300px] h-[300px] bg-[#D27E72]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Minimal Breadcrumb */}
        <div className="flex items-center space-x-2 text-[10px] font-sans text-[#6B625B]/70 mb-12 uppercase tracking-widest select-none">
          <span>Home</span>
          <span>&gt;</span>
          <span className="text-[#2D2A26] font-medium">Contact</span>
        </div>

        {/* Minimalist Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* LEFT COLUMN: Clean Brand Information (5 Cols) */}
          <div className="lg:col-span-5 space-y-8 select-none">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#C6A664] block font-bold">
                C o n c i e r g e &nbsp; S e r v i c e
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light tracking-wide text-[#2D2A26] leading-tight">
                Get In Touch
              </h1>
              <p className="text-xs md:text-sm text-[#6B625B] font-light leading-relaxed">
                Have questions about custom sizing, modifications, or order status? Send us a message and a stylist will get back to you within 12 hours.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-5 pt-4">
              <div className="flex items-center space-x-4">
                <div className="w-9 h-9 rounded-full bg-white border border-[#F5E9E2]/80 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#D27E72]" />
                </div>
                <div>
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#C6A664] block">Flagship Boutique</span>
                  <p className="text-xs text-[#2D2A26] font-serif font-light mt-0.5">DLF Emporio, New Delhi 110070</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-9 h-9 rounded-full bg-white border border-[#F5E9E2]/80 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#D27E72]" />
                </div>
                <div>
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#C6A664] block">Email Support</span>
                  <a href="mailto:concierge@saashluxe.com" className="text-xs text-[#2D2A26] hover:text-[#D27E72] block mt-0.5 font-medium transition-colors">
                    concierge@saashluxe.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-9 h-9 rounded-full bg-white border border-[#F5E9E2]/80 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#D27E72]" />
                </div>
                <div>
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-[#C6A664] block">Call / WhatsApp</span>
                  <a href="tel:+919812345678" className="text-xs text-[#2D2A26] hover:text-[#D27E72] block mt-0.5 font-medium transition-colors">
                    +91 98123 45678
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Minimal Modern Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#F5E9E2]/60 rounded-3xl p-8 md:p-10 shadow-[0_16px_40px_rgba(45,42,38,0.02)]">
              
              <AnimatePresence mode="wait">
                {!isSubmitSuccessful ? (
                  <motion.form
                    key="minimal-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    id="minimal-contact-form"
                  >
                    <div className="space-y-4">
                      {/* Name */}
                      <div>
                        <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#C6A664] block mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-0 top-3 w-4 h-4 text-[#6B625B]/40" />
                          <input
                            id="minimal-contact-name"
                            type="text"
                            required
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-white border-b border-[#F5E9E2] focus:border-[#D27E72] py-2.5 pl-7 pr-2 text-xs font-sans text-[#2D2A26] placeholder:text-[#6B625B]/30 focus:outline-hidden transition-all"
                          />
                        </div>
                      </div>

                      {/* Phone & Email Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#C6A664] block mb-1">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-0 top-3 w-4 h-4 text-[#6B625B]/40" />
                            <input
                              id="minimal-contact-email"
                              type="email"
                              required
                              placeholder="e.g. name@domain.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-white border-b border-[#F5E9E2] focus:border-[#D27E72] py-2.5 pl-7 pr-2 text-xs font-sans text-[#2D2A26] placeholder:text-[#6B625B]/30 focus:outline-hidden transition-all"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#C6A664] block mb-1">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-0 top-3 w-4 h-4 text-[#6B625B]/40" />
                            <input
                              id="minimal-contact-phone"
                              type="tel"
                              placeholder="e.g. +91 98123 45678"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full bg-white border-b border-[#F5E9E2] focus:border-[#D27E72] py-2.5 pl-7 pr-2 text-xs font-sans text-[#2D2A26] placeholder:text-[#6B625B]/30 focus:outline-hidden transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#C6A664] block mb-1.5">
                          How can we help? *
                        </label>
                        <textarea
                          id="minimal-contact-msg"
                          required
                          rows={4}
                          placeholder="Please tell us about your sizing preferences or custom requirements..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-[#FAF7F5] border border-[#F5E9E2] rounded-xl p-3.5 text-xs font-sans text-[#2D2A26] placeholder:text-[#6B625B]/35 focus:outline-hidden focus:border-[#D27E72] transition-colors resize-none leading-relaxed"
                        />
                      </div>
                    </div>

                    <button
                      id="minimal-submit-btn"
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-6 bg-[#D27E72] hover:bg-[#2D2A26] text-white text-[10px] font-sans font-bold uppercase tracking-widest rounded-full shadow-md transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.99] disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Sending Message...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-5 select-none"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#D27E72]/10 flex items-center justify-center mx-auto text-xl">
                      ✦
                    </div>
                    
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-xl font-normal text-[#2D2A26]">
                        Message Sent Successfully
                      </h3>
                      <p className="text-xs text-[#6B625B] font-light leading-relaxed max-w-xs mx-auto">
                        Thank you, {formData.name}. Your inquiry has been sent to our boutique studio registry. A team member will respond soon.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setIsSubmitSuccessful(false);
                        setFormData({ name: "", email: "", phone: "", message: "" });
                      }}
                      className="text-[9px] uppercase tracking-widest text-[#D27E72] font-bold hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
