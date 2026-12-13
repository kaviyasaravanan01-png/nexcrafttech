import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Products from "@/components/Products";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import ServiceShowcaseClient from "@/components/ServiceShowcaseClient";
import Contact from "@/components/Contact";
import Map from "@/components/Map";

export const metadata = {
  title: "NexCraft Technologies — Manufacturing AI, Automation & Websites | Chennai",
  description:
    "Chennai studio for manufacturing AI, automation, and Next.js websites. Live work for Orion Metal, Spark Metal, and products like Manufacturing AI Intelligence.",
  keywords: [
    "NexCraft Technologies",
    "AI solutions Chennai",
    "automation solutions India",
    "data engineering Chennai",
    "prototype development",
    "web development Chennai",
    "SEO services India",
    "AI chatbot development",
    "VantaHire",
    "AI Call Assistant",
    "CamToCode",
    "WhatsApp CRM",
    "PDF AI",
  ],
  alternates: { canonical: "https://nexcrafttech.com" },
  openGraph: {
    title: "NexCraft Technologies — Manufacturing AI, Automation & Websites",
    description:
      "Chennai studio for manufacturing AI, automation, and Next.js websites. Live clients in India and Australia.",
    url: "https://nexcrafttech.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexCraft Technologies — Manufacturing AI, Automation & Websites",
    description:
      "Manufacturing AI, automation, and websites from Chennai. Talk to NexCraft.",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Process />
      <Products />
      <Portfolio />
      <Pricing />
      <FAQ />
      <ServiceShowcaseClient />
      <Contact />
      <Map />
    </>
  );
}
