import type { MetadataRoute } from "next";
import { site, towns } from "@/lib/site";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projects`, changeFrequency: "weekly", priority: 0.9 },
    ...getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...towns.map((t) => ({ url: `${site.url}/retaining-walls/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
