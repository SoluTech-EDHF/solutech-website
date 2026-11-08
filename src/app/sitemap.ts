import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://solutech-future.vercel.app";
  const pages = ["/", "/about", "/services", "/portfolio", "/contact", "/apply", "/consultation"];

  return pages.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/apply" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/apply" ? 0.9 : path === "/consultation" ? 0.85 : 0.8,
  }));
}
