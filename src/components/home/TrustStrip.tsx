// src/components/home/TrustStrip.tsx
import type { HomeAcf } from "@/types/home";

export default function TrustStrip({ items }: { items: HomeAcf["trustItems"] }) {
  if (!items?.length) return null;

  return (
    <section className="relative z-10 bg-white px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1460px] md:-mt-14">
        <div className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-ink/5 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {items.map((item) => (
            <div key={item.trustTitle} className="group flex items-start gap-4 p-6 transition-colors hover:bg-trust md:p-7">
              {/* icon is an svg string typed in WP admin (trusted editors only); [&_svg] sizes it */}
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary [&_svg]:h-5 [&_svg]:w-5 [&_svg]:transition-transform [&_svg]:duration-300 group-hover:[&_svg]:scale-x-[-1]"
                dangerouslySetInnerHTML={{ __html: item.trustIcon ?? "" }}
              />
              <div>
                <p className="font-bold text-ink-dark">{item.trustTitle}</p>
                <p className="mt-1 text-sm text-muted">{item.trustText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
