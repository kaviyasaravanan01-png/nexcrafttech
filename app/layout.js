import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import ClientShell from "@/components/ClientShell";
import { OG_IMAGE, robotsMetadata, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NexCraft Technologies — AI Products & Services | Chennai",
    template: "%s | NexCraft Technologies",
  },
  description:
    "NexCraft Technologies builds AI products and delivers websites, automation, and data work for businesses in India and Australia.",
  keywords: [
    "NexCraft Technologies",
    "AI solutions Chennai",
    "automation solutions India",
    "web development India",
    "web development Chennai",
    "AI chatbot development",
    "Next.js development",
    "Manufacturing AI Intelligence",
    "NexAI Manufacturing Suite",
    "VantaHire",
    "AI Call Assistant",
    "CamToCode",
    "WhatsApp CRM",
    "PDF AI",
  ],
  icons: {
    icon: [{ url: "/nct-logo.svg", type: "image/svg+xml" }],
    shortcut: "/nct-logo.svg",
    apple: "/nct-logo.svg",
  },
  authors: [{ name: "NexCraft Technologies", url: SITE_URL }],
  creator: "NexCraft Technologies",
  publisher: "NexCraft Technologies",
  formatDetection: { telephone: true, email: true },
  openGraph: {
    title: "NexCraft Technologies — AI Products & Engineering Services",
    description: "AI products, websites, automation, and data work for businesses in India and Australia.",
    siteName: "NexCraft Technologies",
    type: "website",
    url: SITE_URL,
    locale: "en_IN",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexCraft Technologies — AI Products & Engineering Services",
    description: "AI products, websites, automation, and data work for businesses in India and Australia.",
    images: ["/twitter-image"],
  },
  robots: robotsMetadata(),
  category: "technology",
  verification: {
    google: "Z0hwStvb4-8GxS7qESjfcI4HhPbfiJNJJHBrbc1hIrg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NexCraft Technologies",
              url: SITE_URL,
              logo: `${SITE_URL}/nct-logo.svg`,
              image: `${SITE_URL}/opengraph-image`,
              description: "NexCraft Technologies builds AI products and delivers websites, automation, and data work for businesses in India and Australia.",
              email: "hello@nexcrafttech.com",
              telephone: "+918778585263",
              address: {
                "@type": "PostalAddress",
                streetAddress: "17/6 Bharathiyar Street, MGR Nagar",
                addressLocality: "Chennai",
                addressRegion: "Tamil Nadu",
                postalCode: "600078",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.facebook.com/nexcrafttech",
                "https://www.instagram.com/nexcrafttech",
                "https://www.linkedin.com/company/nexcrafttech",
                "https://x.com/nexcrafttech",
                "https://www.youtube.com/@nexcrafttech",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+918778585263",
                email: "hello@nexcrafttech.com",
                contactType: "sales",
                availableLanguage: ["English", "Tamil", "Hindi"],
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "NexCraft Technologies",
              url: SITE_URL,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["EducationalOrganization", "LocalBusiness"],
              "@id": `${SITE_URL}/#training`,
              name: "NexCraft Academy",
              url: `${SITE_URL}/training`,
              logo: `${SITE_URL}/nct-logo.svg`,
              image: `${SITE_URL}/opengraph-image`,
              description: "NexCraft Academy schools for technology, management, finance, animation, media, digital learning, and corporate training. Online, Chennai offline, and hybrid.",
              telephone: "+918778585263",
              email: "hello@nexcrafttech.com",
              parentOrganization: { "@type": "Organization", name: "NexCraft Technologies", url: SITE_URL },
              address: {
                "@type": "PostalAddress",
                streetAddress: "17/6 Bharathiyar Street, MGR Nagar",
                addressLocality: "Chennai",
                addressRegion: "Tamil Nadu",
                postalCode: "600078",
                addressCountry: "IN",
              },
              geo: { "@type": "GeoCoordinates", latitude: 13.0378, longitude: 80.2206 },
              areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "Country", name: "India" }],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "NexCraft Technologies",
              image: `${SITE_URL}/opengraph-image`,
              url: SITE_URL,
              telephone: "+918778585263",
              email: "hello@nexcrafttech.com",
              priceRange: "₹15000+",
              address: {
                "@type": "PostalAddress",
                streetAddress: "17/6 Bharathiyar Street, MGR Nagar",
                addressLocality: "Chennai",
                addressRegion: "Tamil Nadu",
                postalCode: "600078",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 13.0378,
                longitude: 80.2206,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "09:00",
                closes: "18:30",
              },
            }),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JJSGBLLT8R"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-JJSGBLLT8R');`}
        </Script>
        <ClientShell>{children}</ClientShell>
        <Analytics />
      </body>
    </html>
  );
}
