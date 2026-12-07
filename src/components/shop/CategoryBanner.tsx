// src/components/shop/CategoryBanner.tsx
import Image from "next/image";

// WP category picture shown under the filter tabs, above sort / display
export default function CategoryBanner({ image }: { image: { sourceUrl: string; altText: string | null } }) {
  return (
    <div className="relative mt-8 h-48 w-full overflow-hidden rounded-2xl bg-bg-alt md:h-72">
      <Image src={image.sourceUrl} alt={image.altText ?? ""} fill sizes="(min-width: 1460px) 1412px, 100vw" className="object-cover" />
    </div>
  );
}
