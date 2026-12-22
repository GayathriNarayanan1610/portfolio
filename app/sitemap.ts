import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/systems",
    "/evals",
    "/writing",
    "/writing/prompt-injection-email-agent",
    "/writing/durable-state-checkpointing",
    "/timeline",
    "/resume",
  ];
  const now = new Date();
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
