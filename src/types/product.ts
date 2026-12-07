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

// from the ark-headless plugin: /wp-json/ark-headless/v1/product-documents (WooCommerce Product Documents)
export interface ProductDocuments {
  title: string;
  sections: { name: string; isDefault: boolean; documents: { label: string; url: string }[] }[];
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
  // short description had an Enfold [av_button] (the "Find stockists" button); the shortcode itself is stripped
  stockist_button?: boolean;
}
