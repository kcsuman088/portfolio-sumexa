import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { Container, PageHero } from "@/components/ui";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI marketing, SEO, paid ads, funnels, and growth strategy insights from sumeXsa.",
  alternates: { canonical: "/blog" }
};

export default function BlogPage() {
  const categories = ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))];
  const featured = blogPosts[0];

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Growth notes for smarter marketing decisions."
        text="Practical ideas on AI marketing, search, ads, funnels, and campaign execution."
      />
      <section className="pb-24">
        <Container>
          <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="flex items-center gap-3 rounded-full border border-primary/10 bg-white/78 px-5 py-3 shadow-sm">
              <Search className="h-5 w-5 text-primary" />
              <input placeholder="Search articles" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button key={category} type="button" className="rounded-full border border-primary/15 bg-white/75 px-4 py-3 text-sm font-bold text-ink/68 hover:border-blue">
                  {category}
                </button>
              ))}
            </div>
          </div>

          <FadeIn className="mb-8 rounded-5xl bg-gradient-to-br from-primary to-blue p-8 text-white shadow-glow">
            <p className="text-sm font-bold uppercase tracking-widest text-white/78">Featured Blog</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold sm:text-4xl">{featured.title}</h2>
            <p className="mt-4 max-w-2xl leading-8 text-white/82">{featured.excerpt}</p>
            <Link href={`/blog/${featured.slug}`} className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-ink">
              Read Featured
            </Link>
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <FadeIn key={post.slug} delay={index * 0.04} className="rounded-4xl border border-primary/10 bg-white/78 p-6 shadow-sm">
                <p className="text-sm font-bold text-primary">{post.category}</p>
                <h2 className="mt-3 font-display text-2xl font-bold">{post.title}</h2>
                <p className="mt-3 min-h-24 leading-7 text-ink/65">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-sm text-ink/50">
                  <span>{post.readTime}</span>
                  <Link href={`/blog/${post.slug}`} className="font-bold text-primary">Read</Link>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 flex justify-center gap-2">
            {[1, 2, 3].map((page) => (
              <button key={page} type="button" className="grid h-11 w-11 place-items-center rounded-full border border-primary/15 bg-white font-bold text-ink/68 hover:border-blue">
                {page}
              </button>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
