import { getAllPublicEntries, SITE_URL } from "@/lib/siteUrls";

const PRIORITY = {
  [SITE_URL]: 1,
  [`${SITE_URL}/training`]: 0.96,
  [`${SITE_URL}/training/schools`]: 0.9,
  [`${SITE_URL}/training/final-year-projects`]: 0.9,
  [`${SITE_URL}/products`]: 0.9,
  [`${SITE_URL}/work`]: 0.85,
  [`${SITE_URL}/blog`]: 0.8,
  [`${SITE_URL}/courses`]: 0.7,
  [`${SITE_URL}/placements`]: 0.65,
  [`${SITE_URL}/internships`]: 0.6,
  [`${SITE_URL}/privacy`]: 0.3,
  [`${SITE_URL}/terms`]: 0.3,
};

function priorityFor(url) {
  if (PRIORITY[url] != null) return PRIORITY[url];
  if (url.includes("/training/schools/")) return 0.88;
  if (url.includes("/training/")) return 0.86;
  if (url.includes("/products/")) return 0.7;
  if (url.includes("/courses/")) return 0.65;
  if (url.includes("/whatsapp-crm/")) return 0.5;
  if (url.includes("/portfolio/")) return 0.6;
  if (url.includes("/blog/")) return 0.6;
  return 0.5;
}

function changeFrequencyFor(url) {
  if (url === SITE_URL || url.includes("/training") || url.includes("/blog")) return "weekly";
  if (url.includes("/products") || url.includes("/work")) return "monthly";
  if (url.includes("/terms") || url.includes("/privacy")) return "yearly";
  return "monthly";
}

export default function sitemap() {
  return getAllPublicEntries().map(({ url, lastModified }) => ({
    url,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: changeFrequencyFor(url),
    priority: priorityFor(url),
  }));
}
