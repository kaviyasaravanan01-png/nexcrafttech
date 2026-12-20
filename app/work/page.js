import WorkIndex from "@/components/WorkIndex";

export const metadata = {
  title: "Client Work — Case Studies",
  description:
    "Case studies from NexCraft Technologies: websites, web apps, and lead-generation platforms delivered for businesses in India and Australia.",
  alternates: { canonical: "https://nexcrafttech.com/work" },
  openGraph: {
    title: "Client Work — NexCraft Technologies",
    description:
      "Websites, web apps, and lead-generation platforms delivered across India and Australia.",
    url: "https://nexcrafttech.com/work",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexCraft Technologies client work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Work — NexCraft Technologies",
    description:
      "Websites, web apps, and lead-generation platforms delivered across India and Australia.",
    images: ["/twitter-image"],
  },
};

export default function WorkPage() {
  return <WorkIndex />;
}
