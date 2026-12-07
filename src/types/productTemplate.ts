// src/types/productTemplate.ts
// Shape of the "Ark Product Page Template" meta box (_arkpt_* postmeta), already parsed for rendering
export interface ProductTemplateQuote {
  text: string;
  author: string;
}

export interface ProductTemplateProtocolItem {
  title: string;
  text: string;
}

export interface ProductTemplate {
  subtitle: string;
  intro: string;
  benefits: string[];
  pack: string;
  infoSubtitle: string;
  infoHeading: string;
  infoHtml: string;
  infoImage: { src: string; alt: string } | null;
  quotes: ProductTemplateQuote[];
  testimonialVideo: string;
  feeding: string[];
  composition: string[];
  storage: string[];
  documentUrl: string;
  protocolHeading: string;
  protocol: ProductTemplateProtocolItem[];
  productVideo: string;
  productVideoCaption: string;
}
