import type { MetadataRoute } from "next";
import { pages } from "@/lib/docs";

const BASE = "https://zbrlang.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/docs", "/extensions", "/support-bot", "/contact", "/privacy", "/terms"];
  const docRoutes = pages().map((p) => p.href);
  const all = Array.from(new Set([...staticRoutes, ...docRoutes]));
  const now = new Date();
  return all.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path.startsWith("/docs") ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/docs") ? 0.8 : 0.5,
  }));
}
