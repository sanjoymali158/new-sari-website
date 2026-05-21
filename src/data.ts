/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "luxe-festive-01",
    title: "Gilded Dahlia Anarkali Suit Set",
    subtitle: "Exquisite Gold Zardozi & Premium Silk",
    price: 189,
    originalPrice: 245,
    image: "/src/assets/images/festive_dress_gold_1779361614098.png",
    gallery: [
      "/src/assets/images/festive_dress_gold_1779361614098.png",
      "/src/assets/images/saash_luxe_festive_banner_1779362357280.png"
    ],
    category: "Suit Set",
    collection: "suits",
    description: "Indulge in pure luxury with this exquisitely tailored Chanderi silk Anarkali style gown. Featuring intricate handmended gold zardozi embroidery detailing on the premium bodice, finished with flowing visual gold borders and a coordinating sheer organza dupatta with scalloped borders. Made for unforgettable celebrations.",
    details: [
      "Royal ivory-gold ensemble with heavy zardozi yolk work",
      "Rich Chanderi Silk with premium sheer organza layers",
      "Semi-flared elegant modern Anarkali silhouette",
      "Finished with handmended scalloped border gota work",
      "Comfort fit with concealed side zipper closure"
    ],
    fabric: "Premium Chanderi Silk with Organza Overlay",
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviewsCount: 38,
    isBestSeller: true,
    handcraftDetails: "Embroidered over 42 hours by master artisans using traditional silver-gilt thread embroidery techniques."
  },
  {
    id: "luxe-kurti-02",
    title: "Rosewood Meadow Kurti Set",
    subtitle: "Delicate Pastel blush rosewood with matching pants",
    price: 79,
    originalPrice: 115,
    image: "/src/assets/images/ethnic_kurti_rose_1779361580845.png",
    gallery: [
      "/src/assets/images/ethnic_kurti_rose_1779361580845.png",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Suit Set",
    collection: "suits",
    description: "Crafted in highly breathable, premium organic linen and cotton blend. Detailed with soft rose tints and delicate, hand-designed floral branch embroidery around the split collar neck and sleeves. This piece strikes a pristine balance between daily chic comfort and luxury storytelling.",
    details: [
      "Breathable organic linen-cotton blend that softens with age",
      "Soft blush rosewood pastel tone, eye-easy minimalist background",
      "Delicate hand-embroidery along split neckline & borders",
      "Three-quarter statement sleeves with subtle wrist vent",
      "Perfect paired with straight pants or visual ivory culottes"
    ],
    fabric: "70% Organic Flax Linen, 30% Pure Cotton",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.7,
    reviewsCount: 24,
    isBestSeller: true,
    inStock: false,
    handcraftDetails: "Hand-stitched detailing featuring nature-inspired branch motifs using organic dyes."
  },
  {
    id: "luxe-coord-03",
    title: "Sand & Zari Minimal Co-ord Set",
    subtitle: "Contemporary Flax Co-ord Duo",
    price: 125,
    originalPrice: 165,
    image: "/src/assets/images/ethnic_coord_beige_1779361597602.png",
    gallery: [
      "/src/assets/images/ethnic_coord_beige_1779361597602.png",
      "/src/assets/images/saash_luxe_festive_banner_1779362357280.png"
    ],
    category: "Co-ord Set",
    collection: "co-ords",
    description: "The perfect minimalist luxury co-ord set for the modern woman. Features a mid-length boxy tunic styled with clean geometric split sides and lightweight, straight-cut cropped trousers. Accentuated with a subtle gold micro-zari thread lining along the borders that shimmers elegantly under warm light.",
    details: [
      "Two-piece tunic and straight-pant ensemble in rich linen texture",
      "Sophisticated neutral sand-beige coloration",
      "Golden micro-zari thread boundary lining",
      "High side-vents and practical in-seam pants pocketing",
      "Versatile styling for upscale lunches or high-concept events"
    ],
    fabric: "100% Premium Heavyweight Belgian Flax Linen",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewsCount: 19,
    isNewArrival: true,
    isBestSeller: true,
    handcraftDetails: "Sourced sustainably and woven by local textile guilds with vintage looms."
  },
  {
    id: "luxe-kurti-04",
    title: "Ivory Flora Sharara Set",
    subtitle: "Featherlight Cotton-Silk with Flared Sharara",
    price: 149,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Sharara Set",
    collection: "sharara",
    description: "A delicate Ivory piece tailored from super-soft premium Mulmul cotton-silk. Designed with hand-sewn lace inlays of floral motifs alongside a heavily flared matching sharara and finished borders. Airy, ultra-feminine, and perfectly polished for hot days that require high aesthetic presentation.",
    details: [
      "Featherlight premium Mulmul silk blend bodice",
      "Pristine off-white shade with semi-sheer layered visual depth",
      "Artisanal open-lace floral frame border inlays with wide flare sharara pants",
      "Delicate high-mandarin neckline with micro pearl closures",
      "Includes premium inner dry slip lining for supreme comfort"
    ],
    fabric: "50% Fine Mulmul Silk, 50% Organic Cotton Thread",
    sizes: ["XS", "S", "M", "L"],
    rating: 4.9,
    reviewsCount: 42,
    isNewArrival: true,
    handcraftDetails: "Integrated with traditional delicate crochet-lace paneling designed individually for every piece."
  },
  {
    id: "luxe-dress-05",
    title: "Elysian Sage Sharara Set",
    subtitle: "Cascading Tiered Silk Sharara Ensemble",
    price: 155,
    originalPrice: 195,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Sharara Set",
    collection: "sharara",
    description: "Our signature flowing ethnic sharara set in a serene sage-green tint. Designed with beautiful flared tier trousers and detailed tunic. Accompanied by a sophisticated silver gota-patti thread framing along the collar, sleeves, and flowing hem. An unmatched silhouette for elegant gatherings.",
    details: [
      "Elegant cascading multi-tiered sharara pants",
      "Soothing mineral sage green visual profile",
      "Fine horizontal silver metallic thread gota patti embroideries",
      "Flattering cinched waistband with soft tie tassels at reverse",
      "Extra wide hem spread for dramatic graceful movement"
    ],
    fabric: "Premium Dupion Silk-Cotton Satin Blend",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.6,
    reviewsCount: 31,
    isBestSeller: true,
    inStock: false,
    handcraftDetails: "Artisanally pleated with custom-molded silver metal-capped tassels on waist cords."
  },
  {
    id: "luxe-coord-06",
    title: "Ochre Heritage Block Co-ord Set",
    subtitle: "Artisanal Organic Cotton Dual",
    price: 110,
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Co-ord Set",
    collection: "co-ords",
    description: "Imbued with a warm ochre-gold tone, this matching tunic and utility pant co-ord highlights the pristine history of artisanal hand-block stamping. Modified under contemporary minimalistic lines to act as a luxurious resort outfit, lounging essential, or a comfortable weekend retreat tunic.",
    details: [
      "Hand-carved wooden block stamping prints using mineral dyes",
      "Elegant V-neck tunic framed with contrasting piping contours",
      "Ankle-length trousers with smart flat-front elasticated waist",
      "Lightweight, extremely airy structure that flows beautifully",
      "Rich organic aesthetic details that command quiet appreciation"
    ],
    fabric: "100% Certified Organic Long-Staple Cotton",
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewsCount: 15,
    isNewArrival: true,
    handcraftDetails: "Printed individually in Rajasthan using eco-safe vegetable ochre paste stamps."
  },
  {
    id: "luxe-festive-07",
    title: "Gul-Bahar Handpainted Suit Set",
    subtitle: "Whisper-Thin Festive Ensemble",
    price: 160,
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Suit Set",
    collection: "suits",
    description: "Channel high-end boutique elegance with the Gul-Bahar Organza set. Features a cloud-soft shear organza overlay over a premium modal lining, highlighting exquisite handpainted powder roses and finished with rich gold tissue border margins. Comes with high-ankle silk trousers.",
    details: [
      "Delicate handpainted rose floral garden motifs",
      "Sheer organza outer kurta with soft premium modal silk inner slip",
      "Warm cream-white base accented by luxury gold tissue boundaries",
      "Elegant boat neckline with micro glass-bead details",
      "Includes coordinate lightweight silk trouser pants"
    ],
    fabric: "Fine Premium Organza Kurta with Modal Trousers",
    sizes: ["XS", "S", "M", "L"],
    rating: 4.9,
    reviewsCount: 22,
    handcraftDetails: "Every rosebud is painted by hand using custom brushstrokes, ensuring that every garment is a wearable painting."
  },
  {
    id: "luxe-dress-08",
    title: "Earthy Essence Palazzo Set",
    subtitle: "Sculptural Linen Flowing Tunic & Wide Palazzo",
    price: 135,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop"
    ],
    category: "Palazzo Set",
    collection: "palazzo",
    description: "An incredibly sophisticated earth-toned tunic and palazzo pants set crafted under high-concept draping constraints. Displays soft minimalist lines with a structured mandarin collar, deep utility slash side pockets, and wide linen palazzo drapes. Pure artistic wearability.",
    details: [
      "Sculpted relaxed-fit ethnic premium tunic format with matching wide palazzo",
      "Grounded oatmeal beige tone highlighting rich textile fibers",
      "Minimal hand-done structural French seams",
      "Distinctive geometric asymmetrical front buttoning",
      "Subtle side-splits for clean walking posture and style ventilation"
    ],
    fabric: "Premium Selected Slub Flax Linen",
    sizes: ["S", "M", "L"],
    rating: 4.5,
    reviewsCount: 11,
    isBestSeller: true,
    handcraftDetails: "Finished with premium coconut shell loop buttons and reinforced double stitchings."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Aishwarya R.",
    rating: 5,
    text: "The details on the Gilded Dahlia Anarkali are breathtaking in person. The fabric feels extremely heavy, luxurious silk, and the fit was as if it was custom tailored to me. Delivery was pristine.",
    date: "April 12, 2026",
    verified: true,
    productTitle: "Gilded Dahlia Festive Anarkali"
  },
  {
    id: "rev-2",
    name: "Meera K.",
    rating: 5,
    text: "I bought the Rosewood Meadow Tunic for general workspace meetings and afternoon gatherings. I received countless compliments on the delicate collar hand-embroidery. Minimal, boutique luxury at its best.",
    date: "May 02, 2026",
    verified: true,
    productTitle: "Rosewood Meadow Linen Tunic"
  },
  {
    id: "rev-3",
    name: "Anjali S.",
    rating: 5,
    text: "These linen co-ords are a masterpiece. The sand-beige tone matches everything and that subtle gold zari border is the kind of quiet luxury detail that defines Saash Luxe. Extremely comfortable.",
    date: "May 18, 2026",
    verified: true,
    productTitle: "Sand & Zari Minimal Lounge Set"
  }
];
