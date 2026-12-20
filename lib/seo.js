export const DEFAULT_SITE_URL = "https://nexcrafttech.com";

export function getSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    DEFAULT_SITE_URL;
  return String(raw).replace(/\/$/, "");
}

export const SITE_URL = getSiteUrl();

export function isProductionIndexable() {
  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === "production";
  }
  return process.env.NODE_ENV === "production";
}

export function robotsMetadata() {
  if (!isProductionIndexable()) {
    return { index: false, follow: false };
  }
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  };
}

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "NexCraft Technologies — AI Products and Engineering Services",
};

export function canonicalUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageSocial({ title, description, path, image, imageAlt }) {
  const url = canonicalUrl(path);
  const ogImage = image
    ? { url: image, width: 1200, height: 630, alt: imageAlt || title }
    : OG_IMAGE;
  return {
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "NexCraft Technologies",
      locale: "en_IN",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image || "/twitter-image"],
    },
  };
}

export function faqJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (items || []).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function courseModeValue(modes = []) {
  const hasOnline = modes.includes("Online");
  const hasOffline = modes.includes("Offline (Chennai)");
  const hasHybrid = modes.includes("Hybrid");
  if (hasHybrid || (hasOnline && hasOffline)) return "blended";
  if (hasOffline) return "onsite";
  if (hasOnline) return "online";
  return "blended";
}
