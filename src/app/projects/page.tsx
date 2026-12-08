import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import { FinalCTA, ProjectCard } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Our Work — Retaining Wall Projects",
  description: "Retaining walls, patios and hardscape projects built by Steel City Retaining Walls across Pittsburgh's South Hills.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-24">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-muted">Our work</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
            Walls we&apos;ve built.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Real jobs from around the South Hills. Click any project for every photo and the details.
          </p>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <ProjectCard p={p} big />
                {p.summary && <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{p.summary}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
