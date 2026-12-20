import { isProductionIndexable, SITE_URL } from "@/lib/seo";

export default function robots() {
  if (!isProductionIndexable()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/training", "/training/", "/_next/static/", "/_next/image"],
        disallow: [
          "/api/",
          "/_next/data/",
          "/portal",
          "/portal/",
          "/enroll",
          "/invoice",
          "/invoice/",
          "/whatsapp-crm/dashboard",
          "/whatsapp-crm/connect",
          "/whatsapp-crm/contacts",
          "/whatsapp-crm/campaigns",
          "/whatsapp-crm/history",
          "/whatsapp-crm/settings",
          "/whatsapp-crm/login",
          "/whatsapp-crm/register",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
