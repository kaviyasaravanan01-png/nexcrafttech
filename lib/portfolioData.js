const portfolioData = {
  spacecrafts: {
    title: "SpaceCrafts",
    tagline: "Furniture store website for Spacecrafts Furniture in Chennai.",
    url: "https://spacecraftsfurniture.in/",
    image: "/project/spacecraftsfuniture.png",
    color: "#6366f1",
    tags: ["Furniture", "Catalogue", "Online store"],
    category: "Web Development",
    duration: "3 weeks",
    year: "2025",
    challenge:
      "Spacecrafts Furniture is a furniture store in Chennai, with a showroom in Ambattur and an online catalogue.",
    solution:
      "NexCraft built a store website where customers can browse the furniture catalogue and order online. Live site: https://spacecraftsfurniture.in/",
    results: [],
    features: [
      "Furniture catalogue browsing",
      "Online ordering",
      "Showroom and contact details",
    ],
  },
  "living-fire-australia": {
    title: "Living Fire Australia",
    tagline: "Fireplace brand website for Living Fire Australia.",
    url: "https://www.livingfire.com.au/",
    image: "/project/livingfire.png",
    color: "#f97316",
    tags: ["Fireplaces", "Brand website", "Showrooms"],
    category: "Business Website",
    duration: "6 weeks",
    year: "2025",
    challenge:
      "Living Fire is a fireplace retailer with showrooms in Richmond and Moorabbin, Victoria.",
    solution:
      "NexCraft built a brand website that presents the fireplace range and the Richmond and Moorabbin showroom details. Live site: https://www.livingfire.com.au/",
    results: [],
    features: [
      "Fireplace range presentation",
      "Richmond and Moorabbin showroom details",
      "Contact information",
    ],
  },
  "blendora-collections": {
    title: "Blendora Collections",
    tagline: "Fashion storefront built for collection browsing and online orders.",
    url: "",
    paused: true,
    statusLabel: "Project paused — site currently offline.",
    image: "/project/blendoracollections.png",
    color: "#ec4899",
    tags: ["Fashion", "Storefront", "Collections"],
    category: "eCommerce",
    duration: "4 weeks",
    year: "2025",
    challenge:
      "Blendora Collections is a fashion brand that needed a storefront for browsing collections and placing orders online.",
    solution:
      "NexCraft built a fashion storefront with collection pages and an online order path. Project paused — site currently offline.",
    results: [],
    features: [
      "Collection pages",
      "Online order path",
    ],
  },
  previzz: {
    title: "Previzz",
    tagline: "Studio website for a Chennai previsualisation company.",
    url: "https://www.previzz.com/",
    image: "/project/previz-featured.png",
    color: "#06b6d4",
    tags: ["Studio website", "Showreels", "Contact form"],
    category: "Business Website",
    duration: "8 weeks",
    year: "2024",
    challenge:
      "Previzz Private Limited is a Chennai studio offering previsuals, animation, VFX, and related visual work.",
    solution:
      "NexCraft built a studio website with featured showreels, service listings, and a contact form. Live site: https://www.previzz.com/",
    results: [],
    features: [
      "Featured showreels",
      "Service listings",
      "Contact form",
    ],
  },
  "spark-metal-fabrications": {
    title: "Spark Metal Fabrications",
    tagline: "Industrial fabrication website for a Dandenong metal workshop.",
    url: "https://sparkmetalfabrications.com.au/",
    image: "/project/sparkmetalfabrications.png",
    color: "#eab308",
    tags: ["Fabrication", "Services", "Contact"],
    category: "Business Website",
    duration: "3 weeks",
    year: "2025",
    challenge:
      "Spark Metal Fabrications is a metal fabrication workshop in Dandenong, Victoria, offering welding, laser cutting, folding, and fabrication.",
    solution:
      "NexCraft built a services website that lists the workshop's fabrication work and contact details. Live site: https://sparkmetalfabrications.com.au/",
    results: [],
    features: [
      "Service pages for welding, laser cutting, folding, and fabrication",
      "Workshop contact details",
      "Dandenong location",
    ],
  },
  "able-interiors-digital": {
    title: "Able Interiors Digital",
    tagline: "Windows, doors, and interiors website for a Chennai showroom.",
    url: "https://www.ableinteriorstudio.com/",
    image: "/project/ableinteriors-ui.png",
    color: "#22c55e",
    tags: ["Windows", "Interiors", "Quote enquiry"],
    category: "Business Website",
    duration: "3 weeks",
    year: "2025",
    challenge:
      "Able Interiors & Windows is a Chennai showroom for uPVC windows, aluminium doors, and interiors.",
    solution:
      "NexCraft built a website that presents the product range, showroom location, and a quote enquiry path. Live site: https://www.ableinteriorstudio.com/",
    results: [],
    features: [
      "Windows, doors, and interiors presentation",
      "Madipakkam showroom and contact details",
      "Get Free Quote path",
    ],
  },
  "prompt-library": {
    title: "Prompt Library",
    tagline: "Marketplace built for browsing AI prompts and tutorials.",
    url: "",
    paused: true,
    statusLabel: "Project paused — site currently offline.",
    image: "/project/promptlibrary.png",
    color: "#4f46e5",
    tags: ["Marketplace", "AI Prompts", "Search"],
    category: "Web Platform",
    duration: "Ongoing",
    year: "2026",
    challenge:
      "Prompt Library needed a marketplace where visitors could browse AI prompts and tutorials.",
    solution:
      "NexCraft built a marketplace for browsing AI prompts and video tutorials, with search. Project paused — site currently offline.",
    results: [],
    features: [
      "Prompt browsing",
      "Video tutorial browsing",
      "Search",
    ],
  },
  "orion-metal-industries": {
    title: "Orion Metal Industries",
    tagline: "B2B fabrication website with quote requests and drawing uploads.",
    url: "https://orionmetalindustries.com.au/",
    image: "/project/orionmetalindustries.png",
    color: "#dc2626",
    tags: ["Fabrication", "Quote requests", "Drawing uploads"],
    category: "Business Website",
    duration: "6 weeks",
    year: "2026",
    challenge:
      "Orion Metal Industries needed a way for B2B buyers to request quotes and upload drawings online.",
    solution:
      "The new site adds both, with a structured enquiry flow for fabrication clients. Live site: https://orionmetalindustries.com.au/",
    results: [],
    features: [
      "Quote request form",
      "Drawing uploads",
      "Service and project pages",
    ],
  },
};

export function getAllPortfolioSlugs() {
  return Object.keys(portfolioData);
}

export function getPortfolioBySlug(slug) {
  return portfolioData[slug] || null;
}

export default portfolioData;
