// src/components/christmas/ChristmasNotice.tsx
import Image from "next/image";
import type { ChristmasAcf } from "@/types/christmas";

export default function ChristmasNotice({ image }: { image: ChristmasAcf["noticeImage"] }) {
  const img = image?.node;
  if (!img) return null;

  return (
    <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-ink/5">
        <Image
          src={img.sourceUrl}
          alt={img.altText || "Christmas opening hours from Ark Animal Care"}
          width={img.mediaDetails?.width ?? 1080}
          height={img.mediaDetails?.height ?? 1080}
          priority
          sizes="(min-width: 768px) 672px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
