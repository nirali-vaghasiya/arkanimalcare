// src/types/product.ts
// shapes match the WooCommerce Store API (wp-json/wc/store/v1) response, not WPGraphQL
export interface WCProductImage {
  id: number;
  src: string;
  thumbnail: string;
  alt: string;
  name: string;
}

export interface WCProductTerm {
  id: number;
  name: string;
  slug: string;
}

export interface WCProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  short_description: string;
  description: string;
  images: WCProductImage[];
  categories: WCProductTerm[];
  brands: WCProductTerm[];
}
