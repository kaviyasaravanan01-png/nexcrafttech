export const WORK_FILTERS = [
  { id: "all", label: "All" },
  { id: "web", label: "Web & SEO" },
  { id: "saas", label: "SaaS" },
  { id: "automation", label: "Automation" },
];

export const workProjects = [
  {
    title: "Spark Metal Fabrications",
    slug: "spark-metal-fabrications",
    filter: "web",
    homeRank: 1,
    meta: "Manufacturing · Australia",
    summary: "Industrial services site with a structured portfolio and enquiry flow.",
    proof: "Custom build · Technical SEO · Lead capture",
    url: "https://sparkmetalfabrications.com.au/",
    image: "/project/sparkmetalfabrications.png",
  },
  {
    title: "Previzz",
    slug: "previzz",
    filter: "saas",
    homeRank: 2,
    meta: "SaaS · Web App",
    summary: "Pre-visualization and project planning platform for design teams.",
    proof: "Interactive React web app · Cloud deployment",
    url: "https://www.previzz.com/",
    image: "/project/previz-featured.png",
  },
  {
    title: "Living Fire Australia",
    slug: "living-fire-australia",
    filter: "web",
    homeRank: 3,
    meta: "Fireplace · Australia",
    summary: "A fireplace brand site that leads visitors from the product range to an enquiry.",
    proof: "Brand website · Product range and enquiry path",
    url: "https://www.livingfire.com.au/",
    image: "/project/livingfire.png",
  },
  {
    title: "Orion Metal Industries",
    slug: "orion-metal-industries",
    filter: "web",
    homeRank: 4,
    meta: "Manufacturing · Australia",
    summary: "A B2B fabrication site with quote requests and drawing uploads.",
    proof: "Quote flow with drawing uploads · Local SEO",
    url: "https://orionmetalindustries.com.au/",
    image: "/project/orionmetalindustries.png",
  },
  {
    title: "Able Interiors Digital",
    slug: "able-interiors-digital",
    filter: "web",
    homeRank: 5,
    meta: "Interior Studio · Web",
    summary: "A studio website built to showcase completed work and book consultations.",
    proof: "Responsive showcase · Fast load speeds",
    url: "https://www.ableinteriorstudio.com/",
    image: "/project/ableinteriors-ui.png",
  },
  {
    title: "SpaceCrafts",
    slug: "spacecrafts",
    filter: "web",
    homeRank: 6,
    meta: "Furniture · India",
    summary: "A furniture store built so customers can browse the catalogue and order online.",
    proof: "Live store · Product catalogue and cart",
    url: "https://spacecraftsfurniture.in/",
    image: "/project/spacecraftsfuniture.png",
  },
  {
    title: "Blendora Collections",
    slug: "blendora-collections",
    filter: "web",
    homeRank: 7,
    meta: "Fashion · India",
    summary: "A fashion storefront built for browsing collections and placing orders online.",
    proof: "Fashion storefront · Collections and orders",
    url: "",
    paused: true,
    statusLabel: "Project paused — site currently offline.",
    image: "/project/blendoracollections.png",
  },
  {
    title: "Prompt Library",
    slug: "prompt-library",
    filter: "saas",
    homeRank: 8,
    meta: "SaaS · Marketplace",
    summary: "A marketplace built for browsing AI prompts and tutorials.",
    proof: "Marketplace · Prompt browsing and search",
    url: "",
    paused: true,
    statusLabel: "Project paused — site currently offline.",
    image: "/project/promptlibrary.png",
  },
];

export function domainLabel(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function getWorkProjects(filter = "all", limit) {
  const list = (filter === "all" ? workProjects : workProjects.filter((project) => project.filter === filter))
    .slice()
    .sort((a, b) => a.homeRank - b.homeRank);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}
