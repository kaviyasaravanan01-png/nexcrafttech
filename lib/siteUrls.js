import { getAllPortfolioSlugs } from "@/lib/portfolioData";
import { getAllBlogPosts } from "@/lib/blogData";
import { getAllProductSlugs } from "@/lib/productsData";
import { getAllCourses } from "@/lib/coursesData";
import { getAllCourseSlugs, getAllSchoolSlugs } from "@/src/data/academyCatalog";
import { SITE_URL } from "@/lib/seo";

export { SITE_URL };

/** Last meaningful content update for pages we have changed (ISO date). */
const TRAINING_UPDATED = "2026-12-21";
const COMPANY_UPDATED = "2026-12-21";

function toUrl(path) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * All indexable public URLs with a real lastModified where we know one.
 * We omit lastModified rather than faking "now", which search engines learn to ignore.
 */
export function getAllPublicEntries() {
  const entries = [
    { path: "/", lastModified: TRAINING_UPDATED },
    { path: "/training", lastModified: TRAINING_UPDATED },
    { path: "/training/schools", lastModified: TRAINING_UPDATED },
    { path: "/training/final-year-projects", lastModified: TRAINING_UPDATED },
    ...getAllSchoolSlugs().map((slug) => ({ path: `/training/schools/${slug}`, lastModified: TRAINING_UPDATED })),
    ...getAllCourseSlugs().map((slug) => ({ path: `/training/${slug}`, lastModified: TRAINING_UPDATED })),
    { path: "/courses", lastModified: TRAINING_UPDATED },
    { path: "/placements", lastModified: TRAINING_UPDATED },
    { path: "/internships", lastModified: TRAINING_UPDATED },
    { path: "/products", lastModified: COMPANY_UPDATED },
    { path: "/work", lastModified: COMPANY_UPDATED },
    { path: "/blog", lastModified: COMPANY_UPDATED },
    { path: "/team", lastModified: COMPANY_UPDATED },
    { path: "/careers", lastModified: COMPANY_UPDATED },
    { path: "/terms", lastModified: COMPANY_UPDATED },
    { path: "/privacy", lastModified: COMPANY_UPDATED },
    { path: "/sitemap-page", lastModified: COMPANY_UPDATED },
    { path: "/whatsapp-crm/docs" },
    { path: "/whatsapp-crm/support" },
    ...getAllCourses().map((c) => ({ path: `/courses/${c.slug}`, lastModified: c.updated })),
    ...getAllProductSlugs().map((slug) => ({ path: `/products/${slug}` })),
    ...getAllPortfolioSlugs().map((slug) => ({ path: `/portfolio/${slug}` })),
    ...getAllBlogPosts().map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.date })),
  ];

  const seen = new Set();
  return entries
    .map(({ path, lastModified }) => ({ url: toUrl(path), lastModified }))
    .filter(({ url }) => {
      if (seen.has(url)) return false;
      seen.add(url);
      return true;
    });
}

/** Back-compat: plain URL list. */
export function getAllPublicUrls() {
  return getAllPublicEntries().map((e) => e.url);
}
