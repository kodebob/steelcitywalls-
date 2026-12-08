// Reads one folder per job from /public/projects/<slug>/ at build time.
//
// To add a job: make a folder like public/projects/bethel-park-patio/, drop the photos in
// (they show in filename order, so name them 01-..., 02-...), optionally a short .mp4,
// and a project.json (copy one from another project). Rebuild and the page appears at
// /projects/bethel-park-patio, on the /projects page and on the homepage.

import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "public", "projects");
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;

export type Photo = { src: string; alt: string; caption?: string; /** CSS object-position for the cover crop, e.g. "50% 25%". */ position?: string };

export type Project = {
  slug: string;
  title: string;
  town: string;
  date?: string;
  featured: boolean;
  order: number;
  summary: string;
  story: string[];
  specs: [string, string][];
  cover: Photo;
  photos: Photo[];
  video?: string;
};

type Meta = Partial<Omit<Project, "slug" | "cover" | "photos" | "video">> & {
  cover?: string;
  coverPosition?: string;
  video?: string;
  captions?: Record<string, string>;
};

function load(slug: string): Project | null {
  const dir = path.join(ROOT, slug);
  if (!fs.statSync(dir).isDirectory()) return null;

  let meta: Meta = {};
  const metaPath = path.join(dir, "project.json");
  if (fs.existsSync(metaPath)) meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));

  const title = meta.title ?? slug.replace(/-/g, " ");
  const town = meta.town ?? "South Hills";
  const files = fs.readdirSync(dir).sort();
  const photos: Photo[] = files
    .filter((f) => IMAGE.test(f))
    .map((f) => {
      const caption = meta.captions?.[f];
      return { src: `/projects/${slug}/${f}`, caption, alt: caption ? `${caption} — ${title}, ${town}` : `${title}, ${town}` };
    });
  if (photos.length === 0) return null;

  const found = photos.find((p) => p.src.endsWith(`/${meta.cover}`)) ?? photos[0];
  const cover = meta.coverPosition ? { ...found, position: meta.coverPosition } : found;
  const videoFile = meta.video ?? files.find((f) => /\.mp4$/i.test(f));

  return {
    slug,
    title,
    town,
    date: meta.date,
    featured: meta.featured ?? false,
    order: meta.order ?? 999,
    summary: meta.summary ?? "",
    story: meta.story ?? [],
    specs: meta.specs ?? [],
    cover,
    photos,
    video: videoFile ? `/projects/${slug}/${videoFile}` : undefined,
  };
}

let cache: Project[] | null = null;

export function getProjects(): Project[] {
  if (cache) return cache;
  if (!fs.existsSync(ROOT)) return (cache = []);
  cache = fs
    .readdirSync(ROOT)
    .map(load)
    .filter((p): p is Project => p !== null)
    .sort((a, b) => a.order - b.order || (b.date ?? "").localeCompare(a.date ?? ""));
  return cache;
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function getFeaturedProject() {
  const all = getProjects();
  return all.find((p) => p.featured) ?? all[0];
}

export function formatDate(d?: string) {
  if (!d) return "";
  const [y, m] = d.split("-").map(Number);
  return m ? new Date(y, m - 1).toLocaleString("en-US", { month: "long", year: "numeric" }) : String(y);
}
