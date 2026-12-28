import type { MetadataRoute } from "next";

const baseUrl = "https://barbon.tech";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/platform",
    "/ai",
    "/solutions",
    "/risky-tech",
    "/security",
    "/cyber-insurance-academy",
    "/resources",
    "/resources/barbon-bci-program",
    "/resources/barbon-bci-program/register",
    "/resources/cyber-underwriting-guide",
    "/resources/ai-risk-framework",
    "/resources/vendor-assurance",
    "/resources/continuous-monitoring",
    "/resources/risk-scoring",
    "/resources/ai-governance-guide",
    "/resources/cyber-insurance-africa",
    "/resources/cyber-insurance-kenya",
    "/resources/ciso-cyber-insurance-guide-2026",
    "/resources/cyber-insurance-intellectual-property",
    "/resources/best-cyber-insurance-kenya",
    "/about",
    "/contact",
    "/demo",
    "/legal/privacy",
    "/legal/terms",
    "/legal/cookies",
    "/legal/dpa",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/legal") ? 0.4 : 0.8,
  }));
}
