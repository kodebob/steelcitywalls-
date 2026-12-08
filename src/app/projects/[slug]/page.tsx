import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getProject, getProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import { PhotoStream } from "@/components/PhotoStream";
import { FinalCTA, ProjectCard, SpecSheet } from "@/components/Sections";
import { ArrowIcon, PhoneIcon } from "@/components/Icons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.town}, PA`,
    description: `${p.summary} Built by ${site.name}.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [p.cover.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const all = getProjects();
  const next = all[(all.findIndex((x) => x.slug === p.slug) + 1) % all.length];

  return (
    <>
      <section className="relative h-[72svh] min-h-[460px] bg-ink text-paper">
        <Image src={p.cover.src} alt={p.cover.alt} fill priority sizes="100vw" className="object-cover" style={p.cover.position ? { objectPosition: p.cover.position } : undefined} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-8 lg:pb-14">
            <nav aria-label="Breadcrumb" className="text-sm text-paper/75">
              <Link href="/projects" className="hover:text-paper hover:underline">Projects</Link> / {p.town}
            </nav>
            <h1 className="mt-3 max-w-4xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
              {p.title}
            </h1>
            <p className="mt-4 text-lg text-paper/85">
              {p.town}, PA{p.date ? ` · ${formatDate(p.date)}` : ""}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xl leading-relaxed text-ink">{p.summary}</p>
              {p.story.map((para) => (
                <p key={para} className="mt-4 leading-relaxed text-muted">{para}</p>
              ))}
              <SpecSheet specs={p.specs} />
              <div className="mt-10 bg-ink p-6 text-paper">
                <p className="font-display text-2xl font-bold leading-tight">Want a wall like this?</p>
                <p className="mt-2 text-steel">Free on-site estimate and a written price.</p>
                <Link
                  href="/#quote"
                  className="mt-5 flex min-h-13 items-center justify-center gap-2 bg-gold px-5 font-semibold text-ink hover:bg-gold-dark"
                >
                  Request an estimate <ArrowIcon className="h-4 w-4" />
                </Link>
                <a href={site.phoneHref} className="mt-3 flex min-h-11 items-center justify-center gap-2 text-paper hover:text-gold">
                  <PhoneIcon className="h-4 w-4 text-gold" /> {site.phone}
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <PhotoStream photos={p.photos} video={p.video} poster={p.photos[2]?.src ?? p.cover.src} />
          </div>
        </div>
      </section>

      {next && next.slug !== p.slug && (
        <section className="border-t border-[#d9d5cc] bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-muted">Next project</p>
            <div className="mt-6 max-w-xl">
              <ProjectCard p={next} big />
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </>
  );
}
