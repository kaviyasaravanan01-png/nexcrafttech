import SitemapClient from "./SitemapClient";

export const metadata = {
  title: "Sitemap",
  description: "Browse the complete sitemap of NexCraft Technologies. Navigate to all pages, products, WhatsApp CRM, blog posts, portfolio projects, and services.",
  alternates: { canonical: "https://nexcrafttech.com/sitemap-page" },
};

export default function SitemapPage() {
  return <SitemapClient />;
}
