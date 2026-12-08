import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowIcon, PhoneIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-center px-5 py-20 sm:px-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-steel">Page not found</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl">
          This page didn&apos;t hold up.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#cfd2d6]">Our walls do. Head back home, see our work, or call us about yours.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="inline-flex min-h-13 items-center justify-center gap-2 bg-gold px-6 font-semibold text-ink transition hover:bg-gold-dark">
            Back to home <ArrowIcon className="h-4 w-4" />
          </Link>
          <Link href="/projects" className="inline-flex min-h-13 items-center justify-center border border-white/40 px-6 font-semibold transition hover:border-paper">
            Our work
          </Link>
          <a href={site.phoneHref} className="inline-flex min-h-13 items-center justify-center gap-2 px-6 font-semibold text-paper hover:text-gold">
            <PhoneIcon className="h-4 w-4 text-gold" /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
