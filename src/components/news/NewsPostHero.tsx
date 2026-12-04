// src/components/news/NewsPostHero.tsx
import Image from "next/image";
import Link from "next/link";
import type { WPPost } from "@/types/post";
import { getPostImage, getPostCategory, getPostCategorySlug, formatPostDate, estimateReadingMinutes, decodeWPEntities } from "@/lib/postHelpers";

// breadcrumb + eyebrow + title + meta row, then the featured image overlapping the warm band below it
export default function NewsPostHero({ post }: { post: WPPost }) {
  const image = getPostImage(post);
  const category = getPostCategory(post);
  const categorySlug = getPostCategorySlug(post);
  const title = decodeWPEntities(post.title.rendered);

  return (
    <section className="bg-warm px-6 pt-10 pb-20 md:pt-14 md:pb-28">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/news/" className="hover:text-primary">
            News
          </Link>
          <span>/</span>
          <span className="text-ink-dark">{category}</span>
        </nav>

        <span className="badge-eyebrow mt-5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          News and insights
        </span>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink-dark md:text-4xl">{title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted">
          {categorySlug ? (
            <Link href={`/news/`} className="rounded-full bg-primary/10 px-2.5 py-1 text-primary hover:bg-primary/20">
              {category}
            </Link>
          ) : (
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">{category}</span>
          )}
          <span>{formatPostDate(post.date)}</span>
          <span aria-hidden>·</span>
          <span>{estimateReadingMinutes(post.content.rendered)} min read</span>
        </div>
      </div>

      {image && (
        <div className="relative mx-auto -mb-16 mt-8 h-[220px] w-full max-w-4xl overflow-hidden rounded-2xl shadow-xl sm:h-[320px] md:h-[400px]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" priority />
        </div>
      )}
    </section>
  );
}
