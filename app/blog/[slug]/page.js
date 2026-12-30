import { getBlogBySlug, getAllBlogSlugs } from "@/lib/blogData";
import { notFound } from "next/navigation";
import BlogPostClient from "./BlogPostClient";

export const revalidate = 3600; // ISR: revalidate every hour
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();
  const keywords = post.keywords
    ? post.keywords.split(",").map((k) => k.trim())
    : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    ...(keywords && { keywords }),
    alternates: { canonical: `https://nexcrafttech.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `https://nexcrafttech.com/blog/${slug}`,
      publishedTime: post.date,
      authors: ["NexCraft Technologies"],
      section: post.category,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/twitter-image"],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();
  return <BlogPostClient post={post} />;
}
