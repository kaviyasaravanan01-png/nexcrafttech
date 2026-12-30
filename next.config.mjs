/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/whatsapp-crm", destination: "/whatsapp-crm/login", permanent: false },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/security", destination: "/#faq", permanent: true },
      { source: "/training/data-science-ai", destination: "/training/data-science-and-artificial-intelligence", permanent: true },
      { source: "/training/data-science-ai/brochure", destination: "/training/data-science-and-artificial-intelligence/brochure", permanent: true },
      { source: "/training/generative-ai-agentic-ai", destination: "/training/generative-ai-and-agentic-ai-development", permanent: true },
      { source: "/training/generative-ai-agentic-ai/brochure", destination: "/training/generative-ai-and-agentic-ai-development/brochure", permanent: true },
      { source: "/training/mlops-llm-engineering", destination: "/training/mlops-and-llm-engineering", permanent: true },
      { source: "/training/mlops-llm-engineering/brochure", destination: "/training/mlops-and-llm-engineering/brochure", permanent: true },
      { source: "/training/data-engineering-lakehouse", destination: "/training/data-engineering-and-modern-lakehouse", permanent: true },
      { source: "/training/data-engineering-lakehouse/brochure", destination: "/training/data-engineering-and-modern-lakehouse/brochure", permanent: true },
      { source: "/training/cyber-security-ethical-hacking", destination: "/training/cyber-security-and-ethical-hacking", permanent: true },
      { source: "/training/cyber-security-ethical-hacking/brochure", destination: "/training/cyber-security-and-ethical-hacking/brochure", permanent: true },
      { source: "/training/cloud-computing-devops", destination: "/training/cloud-computing-and-devops", permanent: true },
      { source: "/training/cloud-computing-devops/brochure", destination: "/training/cloud-computing-and-devops/brochure", permanent: true },
      { source: "/training/java-javascript-full-stack", destination: "/training/java-and-javascript-full-stack-development", permanent: true },
      { source: "/training/java-javascript-full-stack/brochure", destination: "/training/java-and-javascript-full-stack-development/brochure", permanent: true },
      { source: "/training/business-analytics-ai", destination: "/training/business-analytics-and-ai", permanent: true },
      { source: "/training/business-analytics-ai/brochure", destination: "/training/business-analytics-and-ai/brochure", permanent: true },
      { source: "/training/product-management-ai-strategy", destination: "/training/product-management-and-ai-strategy", permanent: true },
      { source: "/training/product-management-ai-strategy/brochure", destination: "/training/product-management-and-ai-strategy/brochure", permanent: true },
      { source: "/training/financial-modeling-valuation", destination: "/training/financial-modeling-valuation-and-analytics", permanent: true },
      { source: "/training/financial-modeling-valuation/brochure", destination: "/training/financial-modeling-valuation-and-analytics/brochure", permanent: true },
      { source: "/training/machine-learning-mlops", destination: "/training/mlops-and-llm-engineering", permanent: true },
      { source: "/training/data-engineering", destination: "/training/data-engineering-and-modern-lakehouse", permanent: true },
      { source: "/training/full-stack-web", destination: "/training/full-stack-web-development", permanent: true },
      { source: "/training/cybersecurity-fundamentals", destination: "/training/cyber-security-and-ethical-hacking", permanent: true },
      { source: "/training/product-management-analytics", destination: "/training/product-management-and-ai-strategy", permanent: true },
    ];
  },
};

export default nextConfig;
