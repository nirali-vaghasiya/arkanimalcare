// src/components/news/NewsPostHero.tsx
import Link from "next/link";
import type { WPPost } from "@/types/post";
import { getPostCategory, formatPostDate, decodeWPEntities } from "@/lib/postHelpers";

// breadcrumb + label + title + date / category / author, same facts WordPress shows
export default function NewsPostHero({ post }: { post: WPPost }) {
  const category = getPostCategory(post);
  const author = post.yoast_head_json?.author;

  return (
    <section className="bg-warm px-6 pt-10 pb-10 md:pt-14 md:pb-12">
      <div className="mx-auto max-w-[1460px]">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/news/" className="text-ink-dark hover:text-primary">
            News
          </Link>
        </nav>

        <span className="badge-eyebrow mt-5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          News and insights
        </span>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink-dark md:text-4xl">{decodeWPEntities(post.title.rendered)}</h1>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden>/</span>
          <span>in {category}</span>
          {author && (
            <>
              <span aria-hidden>/</span>
              <span>by {author}</span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
