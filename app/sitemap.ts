import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/data";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/about", "/blog", "/contact", "/privacy-policy"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date()
  }));

  const posts = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date)
  }));

  return [...routes, ...posts];
}
