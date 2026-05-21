/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Instagram, MessageCircle, X } from "lucide-react";

interface InstaPost {
  id: string;
  image: string;
  likes: string;
  comments: string;
  caption: string;
}

const INSTA_POSTS: InstaPost[] = [
  {
    id: "post-1",
    image: "/src/assets/images/boutique_hero_banner_1779361562865.png",
    likes: "2.8k",
    comments: "142",
    caption: "The morning sun hitting our signature Solstice Ivory-Gold gown. Every detail speaks of slow craftsmanship, designed to breathe and move with grace. ✨ #SaashLuxe #EthnicLuxury #SlowCraftsmanship",
  },
  {
    id: "post-2",
    image: "/src/assets/images/ethnic_kurti_rose_1779361580845.png",
    likes: "1.4k",
    comments: "85",
    caption: "Woven roses. The delicate floral split neck details on our breathable Rosewood Meadow linen tunic. Perfect for afternoon setups or workplace composure. 🌸 #LinenLove #BoutiqueWomensWear",
  },
  {
    id: "post-3",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=400&auto=format&fit=crop",
    likes: "3.2k",
    comments: "210",
    caption: "Super-soft Mulmul silk layered depth. A whisper-thin silhouette designed in classic ivory. For sunny days that require peerless presentation. 🤍 #MulmulSilk #SummerSilhouette",
  },
  {
    id: "post-4",
    image: "/src/assets/images/ethnic_coord_beige_1779361597602.png",
    likes: "1.9k",
    comments: "98",
    caption: "Minimalist flax structure matched with elegant micro-zari thread trims. Simple, luxury, comfortable loungewear co-ords. 🌾 #MinimalistFashion #PremiumLinen",
  },
  {
    id: "post-5",
    image: "/src/assets/images/festive_dress_gold_1779361614098.png",
    likes: "4.5k",
    comments: "324",
    caption: "Close-up of the Gilded Dahlia zardozi panels. Crafted over 42 meticulous hours by master embroidery weavers. Celebrating festive grandiosity with visual flair. 👑 #RoyalWear #AnarkaliGown",
  },
  {
    id: "post-6",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format&fit=crop",
    likes: "2.1k",
    comments: "115",
    caption: "Completing the look with artisanal textures and handpainted motifs. Every garment from our vault has a soul ready to be shared. 🎨 #ArtisanalDetails #EarthToneAesthetics",
  },
];

export default function InstagramGallery() {
  const [activeLightBox, setActiveLightBox] = useState<InstaPost | null>(null);

  return (
    <section id="instagram" className="py-24 bg-bg-luxe border-t border-border-luxe">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Gallery Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[10px] font-sans font-medium uppercase tracking-[0.3em] text-gold-luxe block mb-2">
              s o c i a l &nbsp; f e e d s
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-heading-luxe font-light tracking-wide">
              Shared Elegance
            </h2>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center space-x-3 text-xs font-sans tracking-[0.2em] text-gold-luxe uppercase">
            <Instagram className="w-5 h-5 text-gold-luxe stroke-[1.5]" />
            <a
              id="instalink-btn"
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              @SAASHLUXE.STUDIO
            </a>
          </div>
        </div>

        {/* 6 Post Grid with Hover over panels */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {INSTA_POSTS.map((post) => (
            <motion.div
              id={`insta-post-${post.id}`}
              key={post.id}
              onClick={() => setActiveLightBox(post)}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-border-luxe bg-card-luxe cursor-pointer"
            >
              <img
                src={post.image}
                alt="Instagram boutique post"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
              />

              {/* Hover overlay stats */}
              <div className="absolute inset-0 bg-[#2D2A26]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-2.5 text-[#FFF8F3]">
                <Instagram className="w-5 h-5 opacity-90 stroke-[1.5]" />
                <div className="flex items-center space-x-3.5">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3.5 h-3.5 fill-[#FFF8F3] text-transparent" />
                    <span className="text-[10px] font-sans font-medium">{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-[#FFF8F3] text-transparent" />
                    <span className="text-[10px] font-sans font-medium">{post.comments}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Simulated Dialog */}
      <AnimatePresence>
        {activeLightBox && (
          <div id="insta-lightbox-root" className="fixed inset-0 z-120 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              id="insta-lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightBox(null)}
              className="fixed inset-0 bg-[#2D2A26] backdrop-blur-xs"
            />

            <motion.div
              id="insta-lightbox-dialog"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-[#FFF8F3] rounded-3xl overflow-hidden border border-border-luxe shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
            >
              {/* Close pin */}
              <button
                id="close-lightbox-btn"
                onClick={() => setActiveLightBox(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-heading-luxe text-[#FFF8F3] hover:bg-gold-luxe flex items-center justify-center cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Photo component with natural referrer policy */}
              <div className="aspect-square bg-card-luxe">
                <img
                  src={activeLightBox.image}
                  alt="Expanded Instagram Post Image"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Text, comments, handles */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 pb-3 border-b border-border-luxe/40">
                    <Instagram className="w-4 h-4 text-gold-luxe" />
                    <span className="text-xs font-sans font-medium tracking-wide text-heading-luxe">
                      saashluxe.studio
                    </span>
                  </div>

                  <p className="text-xs font-sans text-text-luxe/90 mt-5 leading-relaxed font-light">
                    {activeLightBox.caption}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-luxe/40 flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs font-sans">
                    <span className="flex items-center space-x-1.5 font-medium text-heading-luxe">
                      <Heart className="w-4 h-4 text-gold-luxe fill-current" />
                      <span>{activeLightBox.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1.5 font-medium text-heading-luxe">
                      <MessageCircle className="w-4 h-4 text-gold-luxe fill-current scale-x-[-1]" />
                      <span>{activeLightBox.comments}</span>
                    </span>
                  </div>
                  
                  <a
                    id="lightbox-external-lnk"
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-gold-luxe hover:underline uppercase font-sans tracking-widest font-semibold"
                  >
                    View on App
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
