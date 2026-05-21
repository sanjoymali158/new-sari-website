/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery: string[];
  category: string;
  collection: string;
  description: string;
  details: string[];
  fabric: string;
  sizes: string[];
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  handcraftDetails?: string;
  inStock?: boolean;
}

export interface CartItem {
  id: string; // Unique combination of product id + size
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  productTitle?: string;
}

export interface CustomToast {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}
