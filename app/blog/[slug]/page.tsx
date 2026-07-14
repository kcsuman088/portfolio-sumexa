import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` }
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="pb-24 pt-32 sm:pt-40">
      <Container className="max-w-4xl">
        <div className="rounded-5xl bg-white/78 p-8 shadow-glow sm:p-12">
          <p className="font-bold text-primary">{post.category} • {post.readTime}</p>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-6xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-ink/68">{post.excerpt}</p>
          <div className="prose prose-lg mt-10 max-w-none text-ink/72">
            <p>
              Modern marketing works best when strategy, creative, and data operate as one system. AI can accelerate that system, but it still needs human positioning, clear goals, and disciplined execution.
            </p>
            <p>
              Start by identifying the business outcome that matters most: qualified leads, booked consultations, sales calls, repeat purchases, or brand visibility. Then build campaigns around the specific customer questions that appear before that action.
            </p>
            <p>
              The advantage comes from iteration. Better research improves messaging. Better messaging improves ads and landing pages. Better reporting shows what deserves more budget and what needs to be fixed.
            </p>
          </div>
        </div>
      </Container>
    </article>
  );
}
