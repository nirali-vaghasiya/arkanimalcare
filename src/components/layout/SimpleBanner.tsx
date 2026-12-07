// src/components/layout/SimpleBanner.tsx
// Announcement bar from the WP Simple Banner plugin (defaults match the plugin's own).
import type { BannerData } from "@/lib/queries/banner";

export default function SimpleBanner({ data }: { data: BannerData | null }) {
  if (!data) return null;
  const link = data.linkColor || "#f16521";
  return (
    <div
      className="simple-banner w-full px-4 py-2 text-center leading-[1.55]"
      style={{ background: data.bg || "#024985", color: data.textColor || "#ffffff", fontSize: data.fontSize || "1em" }}
    >
      <style>{`.simple-banner a{color:${link};text-decoration:underline}`}</style>
      <span dangerouslySetInnerHTML={{ __html: data.text }} />
    </div>
  );
}
