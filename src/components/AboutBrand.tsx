/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, HelpingHand, Award } from "lucide-react";

export default function AboutBrand() {
  const craftPoints = [
    {
      icon: <Sparkles className="w-5 h-5 text-gold-luxe" />,
      title: "Hand-Mended Zari Threads",
      desc: "Each piece is detailed with authentic gold and silver metallic threads, sewn by local families with generational skills.",
    },
    {
      icon: <HelpingHand className="w-5 h-5 text-gold-luxe" />,
      title: "Slow Care Sustainability",
      desc: "We prioritize 100% biodegradable natural flax yarns and organic cotton dyes, reducing chemical waste entirely.",
    },
    {
      icon: <Award className="w-5 h-5 text-gold-luxe" />,
      title: "Couture Tailor Fitments",
      desc: "By designing generous margin seams into our kurtis and co-ords, every item can be altered for a customized contour.",
    },
  ];

  return (
    <section id="story" className="py-24 bg-bg-luxe border-t border-border-luxe">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Brand Story Imagery (Asymmetric Frame Overlay) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 aspect-3/4 rounded-3xl overflow-hidden shadow-2xl bg-card-luxe"
            >
              <img
                src="/src/assets/images/boutique_hero_banner_1779361562865.png"
                alt="Saash Luxe design studio and handmending archives"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter grayscale contrast-110 sepia-[20%]"
              />
            </motion.div>

            {/* Behind Offset solid block */}
            <div className="absolute inset-4 -bottom-4 -left-4 bg-[#F5E9E2] border border-border-luxe rounded-3xl -z-10 hidden md:block" />
          </div>

          {/* Brand Philosophy Text Block */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-[10px] font-sans font-medium uppercase tracking-[0.3em] text-gold-luxe block mb-2">
                h e r i t a g e &nbsp; p o r t r a i t
              </span>
              
              <h2 className="text-3xl md:text-5xl font-serif text-heading-luxe font-light tracking-wide leading-tight">
                Crafting the Soul of <br />
                <span className="italic font-normal text-gold-luxe">Boutique Slow Fashion</span>
              </h2>
              
              <div className="w-12 h-[1px] bg-gold-luxe my-5" />
            </div>

            <p className="text-xs md:text-sm text-text-luxe font-light leading-relaxed">
              At Saash Luxe, our goal is to preserve authentic Indian fabric heritage under modern, minimalist lines. We work directly with independent weaving families across handloom clusters, honoring their legacy with fair compensation and clean workspace environments. 
              <br /><br />
              Every kurti, ethnic dress, and co-ord duo is crafted in boutique, small-batch runs—never mass-manufactured—ensuring your wardrobe represents mindful artistry, peerless finishing, and personal character.
            </p>

            {/* List of Craft Pillars */}
            <div className="space-y-6 pt-4 border-t border-border-luxe/40">
              {craftPoints.map((point, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="p-2.5 rounded-full bg-[#F5E9E2]/40 border border-border-luxe/50 shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-serif font-medium text-heading-luxe">
                      {point.title}
                    </h4>
                    <p className="text-xs text-text-luxe/85 leading-relaxed mt-0.5 font-light">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
