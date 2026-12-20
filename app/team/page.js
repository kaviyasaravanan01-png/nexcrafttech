import TeamPageClient from "./TeamPageClient";

export const metadata = {
  title: "Our Team",
  description:
    "Meet the NexCraft Technologies team in Chennai. Developers, designers, and specialists building products and client work for India and Australia.",
  alternates: { canonical: "https://nexcrafttech.com/team" },
  openGraph: {
    title: "Our Team — NexCraft Technologies",
    description: "The Chennai team behind NexCraft products and client delivery.",
    url: "https://nexcrafttech.com/team",
    type: "website",
  },
};

export default function TeamPage() {
  return <TeamPageClient />;
}
