import Link from "next/link";
import { site, towns } from "@/lib/site";
import { Logo } from "./Logo";
import { PhoneIcon } from "./Icons";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/projects", label: "Our Work" },
  { href: "/#process", label: "Process" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] font-semibold text-steel transition hover:text-paper">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 font-display text-xl font-bold tracking-wide text-paper transition hover:text-gold md:inline-flex"
          >
            <PhoneIcon className="h-5 w-5 text-gold" />
            {site.phone}
          </a>
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-gold text-ink md:hidden"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
          <Link
            href="/#quote"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-[3px] bg-gold px-5 text-[15px] font-bold text-ink transition hover:bg-gold-dark md:inline-flex"
          >
            Free Estimate
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-steel lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm leading-relaxed">
            Retaining walls, patios, walkways and outdoor fireplaces across {site.region}.
          </p>
          <p className="mt-5 text-sm">
            {site.legalName}
            <br />
            PA HIC #{site.hic} · {site.insurance}
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-widest text-paper">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={site.phoneHref} className="font-display text-2xl font-bold text-gold hover:text-paper">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-paper">{site.email}</a>
            </li>
            <li>
              <Link href="/#quote" className="hover:text-paper">Request a free estimate →</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-widest text-paper">Service area</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {towns.map((t) => (
              <li key={t.slug}>
                <Link href={`/retaining-walls/${t.slug}`} className="hover:text-paper">{t.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 px-5 pt-6 text-sm sm:px-8">
        © {new Date().getFullYear()} {site.legalName}. All rights reserved.
      </div>
    </footer>
  );
}

// Thumb-reach call + quote buttons on phones, where most local leads come from.
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-white/10 bg-ink p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <a
        href={site.phoneHref}
        className="flex min-h-13 items-center justify-center gap-2 rounded-[3px] border-2 border-gold text-base font-bold text-gold"
      >
        <PhoneIcon className="h-5 w-5" /> Call now
      </a>
      <Link
        href="/#quote"
        className="flex min-h-13 items-center justify-center rounded-[3px] bg-gold text-base font-bold text-ink"
      >
        Free estimate
      </Link>
    </div>
  );
}
