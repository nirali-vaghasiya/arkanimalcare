// src/components/news/NewsCard.tsx
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface NewsCardProps {
  title: string;
  href: string;
  src: string;
  date: string;
  category: string;
  excerpt?: string;
  index?: number;
}

// news/blog post card — same elevation/hover language as ProductCard, different content shape (image + eyebrow date/category + title)
export default function NewsCard({ title, href, src, date, category, excerpt, index = 0 }: NewsCardProps) {
  return (
    <Link
      href={href}
      style={{ animationDelay: `${index * 0.08}s` }}
      className="animate-fade-up group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
    >
      <div className="relative h-[280px] w-full overflow-hidden bg-bg-alt">
        <Image
          src={src}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted">
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">{category}</span>
          <span>{date}</span>
        </div>
        <h3 className="mt-3 line-clamp-2 text-lg font-bold text-ink-dark">{title}</h3>
        {excerpt && <p className="mt-2 line-clamp-3 text-sm text-muted">{excerpt}</p>}
        <span className="mt-auto inline-flex pt-4 items-center gap-1.5 text-sm font-semibold text-primary">
          Read the story
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
