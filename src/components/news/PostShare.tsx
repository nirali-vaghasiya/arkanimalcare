// src/components/news/PostShare.tsx
"use client";

import { useEffect, useState } from "react";

type Net = { name: string; glyph: string; href: (u: string, t: string) => string };

const NETWORKS: Net[] = [
  { name: "Facebook", glyph: "f", href: (u, t) => `https://www.facebook.com/sharer.php?u=${u}&t=${t}` },
  { name: "X", glyph: "𝕏", href: (u, t) => `https://twitter.com/share?text=${t}&url=${u}` },
  { name: "WhatsApp", glyph: "W", href: (u, t) => `https://api.whatsapp.com/send?text=${t}%20${u}` },
  { name: "Pinterest", glyph: "P", href: (u, t) => `https://pinterest.com/pin/create/button/?url=${u}&description=${t}` },
  { name: "LinkedIn", glyph: "in", href: (u, t) => `https://www.linkedin.com/shareArticle?mini=true&title=${t}&url=${u}` },
  { name: "Tumblr", glyph: "t", href: (u, t) => `https://www.tumblr.com/share/link?url=${u}&name=${t}` },
  { name: "VK", glyph: "VK", href: (u, t) => `https://vk.com/share.php?url=${u}&title=${t}` },
  { name: "Reddit", glyph: "r", href: (u, t) => `https://reddit.com/submit?url=${u}&title=${t}` },
  { name: "Email", glyph: "✉", href: (u, t) => `mailto:?subject=${t}&body=${u}` },
];

// same 9 networks WordPress offers, as plain links (no JS)
export default function PostShare({ path, title }: { path: string; title: string }) {
  // real site origin is only known in the browser (no site URL env set); links are plain until then
  const [origin, setOrigin] = useState(process.env.NEXT_PUBLIC_SITE_URL ?? "");
  useEffect(() => setOrigin(window.location.origin), []);
  const u = encodeURIComponent(origin + path);
  const t = encodeURIComponent(title);
  return (
    <div className="mt-10">
      <p className="text-base font-semibold text-ink-dark">Share this entry</p>
      <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-9 md:max-w-[740px]">
        {NETWORKS.map((n) => (
          <a
            key={n.name}
            href={n.href(u, t)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${n.name}`}
            className="flex h-14 items-center justify-center bg-white text-sm font-bold text-muted transition-colors hover:bg-primary hover:text-white"
          >
            {n.glyph}
          </a>
        ))}
      </div>
    </div>
  );
}
