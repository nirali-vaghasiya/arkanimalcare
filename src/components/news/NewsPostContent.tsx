// src/components/news/NewsPostContent.tsx
import Image from "next/image";
import Link from "next/link";
import type { WPPost } from "@/types/post";

// single news/blog post — hero (breadcrumb, category, date, title) + featured image + WP content
export default function NewsPostContent({ post }: { post: WPPost }) {
  const category = post.categories.nodes[0]?.name ?? "News";
  const date = new Date(post.date).toLocaleDateString("en-IE", { year: "numeric", month: "long", day: "numeric" });

  return (
    <main>
      <section className="bg-warm px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1460px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/news" className="hover:text-primary">
              News
            </Link>
          </nav>
          <span className="badge-eyebrow mt-5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            News and insights
          </span>
          <h1 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-ink-dark md:text-4xl">{post.title}</h1>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-muted">
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">{category}</span>
            <span>{date}</span>
          </div>
        </div>
      </section>

      {post.featuredImage && (
        <div className="relative mx-auto mt-8 h-[220px] w-full max-w-[1460px] overflow-hidden rounded-2xl px-6 sm:h-[320px] md:h-[480px]">
          <Image
            src={post.featuredImage.node.sourceUrl}
            alt={post.featuredImage.node.altText || post.title}
            fill
            sizes="(min-width: 1460px) 1460px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      )}

      {post.content && (
        <article
          className="prose mx-auto max-w-[1460px] px-6 py-10 text-ink [&_a]:text-primary [&_h2]:text-ink-dark [&_h3]:text-ink-dark"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      )}
    </main>
  );
}
