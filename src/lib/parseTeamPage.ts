// src/lib/parseTeamPage.ts
import { decodeWPEntities } from "@/lib/postHelpers";

// shape of a member parsed from the Enfold HTML (separate from the ACF-based TeamMember in @/types/team)
export interface ParsedTeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  more: string;
}

const strip = (html: string) => decodeWPEntities(html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());

// Enfold page: one flex_column block per person (photo + name/role/bio paragraphs + <details> for the rest)
export function parseTeamPage(html: string): ParsedTeamMember[] {
  return html
    .split(/<div\s+class='flex_column/)
    .slice(1)
    .map((chunk) => {
      const image = chunk.match(/<img[^>]*\ssrc="([^"]+)"/)?.[1] ?? "";
      const text = chunk.match(/<div class='avia_textblock'[^>]*>([\s\S]*?)<\/div><\/section>/)?.[1] ?? "";
      const [main, detail = ""] = text.split(/<details>/);
      const paras = [...main.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => strip(m[1]));
      return {
        name: paras[0] ?? "",
        role: paras[1] ?? "",
        image,
        bio: paras.slice(2).join(" "),
        more: [...detail.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => strip(m[1])).join(" "),
      };
    })
    .filter((m) => m.name && m.image);
}
