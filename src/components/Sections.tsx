import Link from "next/link";
import Image from "next/image";
import { faqs, services, site, steps, towns, warningSigns } from "@/lib/site";
import { getFeaturedProject, getProjects, type Project } from "@/lib/projects";
import { QuoteForm } from "./QuoteForm";
import { ArrowIcon, PhoneIcon } from "./Icons";
import { WallSectionDrawing, wallParts } from "./WallSection";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const h2 = "font-display text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl";

function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-[13px] font-bold uppercase tracking-[0.18em] ${dark ? "text-steel" : "text-muted"}`}>{children}</p>
  );
}

/* ---------------- Hero: real photo, headline on it, form beside it ---------------- */

export function Hero({ town }: { town?: string }) {
  const hero = getFeaturedProject()?.cover;
  const where = town ? `${town}, PA` : "Greater Pittsburgh";
  return (
    <section className="bg-ink text-paper">
      <div className="lg:grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-12">
        <div className="relative h-[58svh] min-h-[420px] lg:col-span-7 lg:h-auto">
          <Image
            src={site.heroImage ?? hero?.src ?? ""}
            alt={site.heroImage ? site.heroAlt : hero?.alt ?? ""}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-[55%_50%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-paper/80">Retaining walls · {where}</p>
            <h1 className="mt-3 max-w-2xl font-display text-[3.4rem] font-extrabold uppercase leading-[0.86] tracking-tight sm:text-7xl xl:text-[6.5rem]">
              {town ? (
                <>
                  Retaining walls
                  <br />
                  in {town}
                </>
              ) : (
                <>
                  Built to hold.
                  <br />
                  Built to last.
                </>
              )}
            </h1>
          </div>
        </div>

        <div id="quote" className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-5 lg:px-12 lg:py-12">
          <p className="max-w-md text-lg leading-relaxed text-[#cfd2d6]">
            New walls, failing-wall replacements, patios and walkways. Walls over 4 ft are engineered and permitted —
            we handle that for you.
          </p>
          <div className="mt-8 border-t border-white/15 pt-8">
            <h2 className="font-display text-3xl font-bold leading-none">Free estimate</h2>
            <p className="mb-6 mt-2 text-steel">We come out, measure, and give you a written price.</p>
            <QuoteForm town={town} dark />
          </div>
          <a href={site.phoneHref} className="mt-8 inline-flex items-center gap-3 text-steel hover:text-paper">
            <PhoneIcon className="h-5 w-5 text-gold" />
            <span>
              Or call / text <span className="font-display text-2xl font-bold tracking-wide text-paper">{site.phone}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Proof line: plain facts, no icons ---------------- */

export function TrustStrip() {
  const items = [`PA HIC #${site.hic}`, "$1M liability insured", "Engineered walls over 4 ft", "Free written estimates"];
  return (
    <section aria-label="Credentials" className="border-b border-[#d9d5cc] bg-paper">
      <ul className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
        {items.map((t, i) => (
          <li
            key={t}
            className={`py-5 text-[15px] font-semibold text-ink sm:py-6 ${i % 2 ? "border-l border-[#d9d5cc] pl-5" : ""} ${
              i > 0 ? "lg:border-l lg:border-[#d9d5cc] lg:pl-6" : ""
            } ${i > 1 ? "border-t border-[#d9d5cc] lg:border-t-0" : ""}`}
          >
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Featured job: video + spec sheet ---------------- */

export function FeaturedProject() {
  const p = getFeaturedProject();
  if (!p) return null;
  return (
    <section id="work" className="reveal bg-paper">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28`}>
        <div className="lg:col-span-5">
          <Label>Featured job · {p.town}</Label>
          <h2 className={`${h2} mt-4`}>{p.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{p.summary}</p>
          <SpecSheet specs={p.specs} />
          <Link
            href={`/projects/${p.slug}`}
            className="mt-8 inline-flex min-h-13 items-center gap-2 bg-ink px-6 font-semibold text-paper transition hover:bg-ink-3"
          >
            See the whole job — {p.photos.length} photos <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        <figure className="lg:col-span-7">
          {p.video ? (
            <video
              src={p.video}
              poster={p.photos[2]?.src ?? p.cover.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`Video of the finished wall in ${p.town}`}
              className="aspect-[4/5] w-full bg-ink object-cover sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:max-h-[760px]"
            />
          ) : (
            <div className="relative aspect-[5/4] bg-ink">
              <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:1024px) 700px, 100vw" className="object-cover" />
            </div>
          )}
          <figcaption className="mt-3 text-sm text-muted">{p.title}, {p.town}.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function SpecSheet({ specs }: { specs: [string, string][] }) {
  if (!specs.length) return null;
  return (
    <dl className="mt-10 border-t-2 border-ink">
      {specs.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-[#d9d5cc] py-3.5">
          <dt className="text-sm font-bold uppercase tracking-wider text-muted">{k}</dt>
          <dd className="font-semibold text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------------- Project cards ---------------- */

export function ProjectCard({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-ink ${big ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[16/11]"}`}>
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes={big ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, 50vw"}
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          style={p.cover.position ? { objectPosition: p.cover.position } : undefined}
        />
        {p.video && <span className="absolute right-3 top-3 bg-ink/85 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-paper">Video</span>}
      </div>
      <div className="mt-3 flex justify-between gap-4 text-sm">
        <span className="font-semibold text-ink group-hover:underline group-hover:underline-offset-4">{p.title}</span>
        <span className="shrink-0 text-muted">{p.town}</span>
      </div>
    </Link>
  );
}

export function Gallery() {
  const featured = getFeaturedProject();
  const others = getProjects().filter((p) => p.slug !== featured?.slug);
  const tiles = others.slice(0, 2).map((p) => ({ p }));
  return (
    <section className="reveal bg-paper pb-20 lg:pb-28">
      <div className={wrap}>
        <div className="flex items-end justify-between gap-6 border-t border-[#d9d5cc] pt-10">
          <h2 className={h2}>More of our work</h2>
          <Link href="/projects" className="inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline">
            All projects <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        {featured && (
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <PhotoTile src={featured.photos[1]?.src ?? featured.cover.src} alt={featured.photos[1]?.alt ?? featured.cover.alt} href={`/projects/${featured.slug}`} label={featured.photos[1]?.caption} place={featured.town} big />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              {tiles.map(({ p }) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
              {featured.photos.slice(3, 3 + Math.max(0, 2 - tiles.length)).map((ph) => (
                <PhotoTile key={ph.src} src={ph.src} alt={ph.alt} href={`/projects/${featured.slug}`} label={ph.caption} place={featured.town} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function PhotoTile({ src, alt, href, label, place, big = false }: { src: string; alt: string; href: string; label?: string; place: string; big?: boolean }) {
  return (
    <Link href={href} className="group block">
      <div className={`relative overflow-hidden bg-ink ${big ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[16/11]"}`}>
        <Image src={src} alt={alt} fill sizes={big ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, 50vw"} className="object-cover transition duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-3 flex justify-between gap-4 text-sm">
        <span className="font-semibold text-ink group-hover:underline group-hover:underline-offset-4">{label}</span>
        <span className="shrink-0 text-muted">{place}</span>
      </div>
    </Link>
  );
}

/* ---------------- Services: a plain list, not icon cards ---------------- */

export function Services() {
  const all = getProjects();
  const sideImg = (all.find((p) => !p.featured) ?? all[0])?.cover;
  return (
    <section id="services" className="reveal bg-white">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-4">
          <Label>What we build</Label>
          <h2 className={`${h2} mt-4`}>Walls first. Then the rest of the yard.</h2>
          {sideImg && (
            <div className="relative mt-10 hidden aspect-[4/5] lg:block">
              <Image src={sideImg.src} alt={sideImg.alt} fill sizes="400px" className="object-cover" />
            </div>
          )}
        </div>
        <ul className="border-t-2 border-ink lg:col-span-8">
          {services.map((s, i) => (
            <li key={s.slug} className="grid gap-2 border-b border-[#d9d5cc] py-8 sm:grid-cols-[4rem_1fr] sm:gap-6">
              <span className="font-display text-xl font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-3xl font-bold leading-none sm:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{s.blurb}</p>
              </div>
            </li>
          ))}
          <li className="pt-8 sm:pl-[5.5rem]">
            <Link
              href="/#quote"
              className="inline-flex min-h-13 items-center gap-2 bg-ink px-6 font-semibold text-paper transition hover:bg-ink-3"
            >
              Tell us about your project <ArrowIcon className="h-4 w-4" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------------- How we build: the wall in section ---------------- */

export function HowWeBuild() {
  return (
    <section id="how-we-build" className="reveal border-t border-[#d9d5cc] bg-paper">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28`}>
        <div className="lg:col-span-5">
          <Label>How we build</Label>
          <h2 className={`${h2} mt-4`}>What goes into a wall that lasts.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            A wall is only as good as what&apos;s under it and behind it. Most of it is buried by the time you see the finished job,
            so here it is.
          </p>
          <ol className="mt-10 border-t-2 border-ink">
            {wallParts.map((part, i) => (
              <li key={part.title} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-[#d9d5cc] py-3.5">
                <span className="flex h-6 w-6 items-center justify-center bg-ink font-display text-sm font-bold text-gold">{i + 1}</span>
                <p className="leading-snug text-muted">
                  <span className="font-semibold text-ink">{part.title}.</span> {part.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Every wall we build gets a compacted base and drainage. Walls over 4 ft are designed by a professional engineer, and we build them
            to that plan.
          </p>
        </div>
        <figure className="lg:col-span-7 lg:self-center">
          <div className="border border-[#d9d5cc] bg-white p-4 sm:p-8">
            <WallSectionDrawing className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-sm text-muted">Segmental block retaining wall in section. Simplified; every engineered wall follows its own design.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------------- Failing wall ---------------- */

export function WarningSigns() {
  return (
    <section className="bg-ink text-paper">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-5">
          <Label dark>Got a wall that&apos;s moving?</Label>
          <h2 className={`${h2} mt-4`}>It won&apos;t fix itself. It only gets more expensive.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#cfd2d6]">
            Freeze-thaw winters and spring rain are hard on old walls. If you see any of these, have it looked at
            before it lets go.
          </p>
          <Link
            href="/#quote"
            className="mt-8 inline-flex min-h-13 items-center gap-2 bg-gold px-6 font-semibold text-ink transition hover:bg-gold-dark"
          >
            Have us look at it — free <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        <ol className="lg:col-span-7">
          {warningSigns.map((w, i) => (
            <li key={w.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/15 py-6 last:border-b">
              <span className="font-display text-2xl font-bold text-gold">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold leading-none">{w.title}</h3>
                <p className="mt-2 text-[#cfd2d6]">{w.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

export function Process() {
  return (
    <section id="process" className="reveal bg-paper">
      <div className={`${wrap} py-20 lg:py-28`}>
        <Label>How a job goes</Label>
        <h2 className={`${h2} mt-4 max-w-2xl`}>From first call to finished wall.</h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-5">
              <span className="text-sm font-bold uppercase tracking-widest text-muted">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function FAQ() {
  return (
    <section id="faq" className="reveal bg-white">
      <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-12 lg:py-28`}>
        <div className="lg:col-span-4">
          <Label>Questions</Label>
          <h2 className={`${h2} mt-4`}>What people ask us.</h2>
          <p className="mt-5 text-muted">
            Something else? Call or text{" "}
            <a href={site.phoneHref} className="font-semibold text-ink underline underline-offset-4">
              {site.phone}
            </a>
            .
          </p>
        </div>
        <div className="border-t-2 border-ink lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-[#d9d5cc]">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-xl font-semibold leading-snug">
                {f.q}
                <span className="faq-icon shrink-0 text-2xl font-light leading-none text-muted transition" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Service area: just a list of towns ---------------- */

export function ServiceArea({ current }: { current?: string }) {
  return (
    <section className="border-t border-[#d9d5cc] bg-paper">
      <div className={`${wrap} grid gap-8 py-16 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Label>Where we work</Label>
          <p className="mt-3 font-display text-3xl font-bold leading-tight">Pittsburgh and the communities around it.</p>
          <p className="mt-3 max-w-sm text-muted">Don&apos;t see your town? If you&apos;re within an hour of the city, call us.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
          {(["South", "North", "East", "City"] as const).map((area) => (
            <div key={area}>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">
                {area === "City" ? "In the city" : `${area} of the city`}
              </h3>
              <ul className="mt-2 space-y-1">
                {towns
                  .filter((t) => t.area === area)
                  .map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/retaining-walls/${t.slug}`}
                        aria-current={current === t.slug ? "page" : undefined}
                        className={`inline-block py-1 underline-offset-4 hover:underline ${
                          current === t.slug ? "font-bold text-ink underline" : "text-muted hover:text-ink"
                        }`}
                      >
                        {t.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Closing CTA over a photo ---------------- */

export function FinalCTA() {
  const f = getFeaturedProject();
  const bg = f?.photos[1]?.src ?? f?.cover.src;
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      {bg && <Image src={bg} alt="" fill sizes="100vw" className="object-cover opacity-40" />}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden="true" />
      <div className={`${wrap} relative py-20 lg:py-28`}>
        <h2 className="max-w-2xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
          Let&apos;s look at your wall.
        </h2>
        <p className="mt-5 max-w-lg text-lg text-[#cfd2d6]">Free on-site estimate and a written price. No pressure.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.phoneHref}
            className="inline-flex min-h-15 items-center justify-center gap-3 bg-gold px-7 font-display text-2xl font-bold tracking-wide text-ink transition hover:bg-gold-dark"
          >
            <PhoneIcon className="h-5 w-5" /> {site.phone}
          </a>
          <Link
            href="/#quote"
            className="inline-flex min-h-15 items-center justify-center gap-2 border border-white/40 px-7 font-semibold transition hover:border-paper hover:bg-white/5"
          >
            Request an estimate online <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
