// src/lib/parseProductTemplate.ts
import type { ProductTemplate, ProductTemplateQuote } from "@/types/productTemplate";

export interface MetaItem {
  key: string;
  value: string | null;
}

export const TEMPLATE_META_KEYS = [
  "_arkpt_enabled", "_arkpt_subtitle", "_arkpt_intro", "_arkpt_benefits", "_arkpt_pack",
  "_arkpt_information", "_arkpt_info_heading", "_arkpt_info_subtitle", "_arkpt_information_image",
  "_arkpt_information_image_alt", "_arkpt_testimonials", "_arkpt_video", "_arkpt_feeding",
  "_arkpt_composition", "_arkpt_storage", "_arkpt_document", "_arkpt_protocol_heading",
  "_arkpt_protocol", "_arkpt_product_video", "_arkpt_product_video_caption",
];

const lines = (v: string) => v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

// Meta box stores one quote per line as: “text” Name, Role
function parseQuotes(v: string): ProductTemplateQuote[] {
  return lines(v).map((line) => {
    const m = line.match(/^(.*[”"])\s*(.*)$/);
    return m ? { text: m[1], author: m[2] } : { text: line, author: "" };
  });
}

// Blocks are split by a blank line; first line of a block is its title
function parseProtocol(v: string) {
  return v
    .split(/\r?\n\s*\r?\n/)
    .map(lines)
    .filter((b) => b.length > 0)
    .map((b) => ({ title: b[0], text: b.slice(1).join(" ") }));
}

// Returns null when the admin has the template switched off for this product
export function parseProductTemplate(meta: MetaItem[]): ProductTemplate | null {
  const m: Record<string, string> = {};
  for (const item of meta) m[item.key] = item.value ?? "";
  if (m._arkpt_enabled !== "1") return null;

  return {
    subtitle: m._arkpt_subtitle ?? "",
    intro: m._arkpt_intro ?? "",
    benefits: lines(m._arkpt_benefits ?? ""),
    pack: m._arkpt_pack ?? "",
    infoSubtitle: m._arkpt_info_subtitle ?? "",
    infoHeading: m._arkpt_info_heading ?? "",
    infoHtml: m._arkpt_information ?? "",
    infoImage: m._arkpt_information_image
      ? { src: m._arkpt_information_image, alt: m._arkpt_information_image_alt ?? "" }
      : null,
    quotes: parseQuotes(m._arkpt_testimonials ?? ""),
    testimonialVideo: m._arkpt_video ?? "",
    feeding: lines(m._arkpt_feeding ?? ""),
    composition: lines(m._arkpt_composition ?? ""),
    storage: lines(m._arkpt_storage ?? ""),
    documentUrl: m._arkpt_document ?? "",
    protocolHeading: m._arkpt_protocol_heading ?? "",
    protocol: parseProtocol(m._arkpt_protocol ?? ""),
    productVideo: m._arkpt_product_video ?? "",
    productVideoCaption: m._arkpt_product_video_caption ?? "",
  };
}
