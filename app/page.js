import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Products from "@/components/Products";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Map from "@/components/Map";
import { pageSocial } from "@/lib/seo";

const HOME_TITLE = "NexCraft Technologies — AI Products & Services | Chennai";
const HOME_DESCRIPTION =
  "NexCraft Technologies builds AI products and delivers websites, automation, and data work for businesses in India and Australia.";

export const metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    "NexCraft Technologies",
    "AI solutions Chennai",
    "web development Chennai",
    "Manufacturing AI Intelligence",
    "AI products India Australia",
  ],
  ...pageSocial({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
  }),
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Products />
      <Portfolio />
      <Process />
      <Pricing />
      <FAQ />
      <Contact />
      <Map />
    </>
  );
}
