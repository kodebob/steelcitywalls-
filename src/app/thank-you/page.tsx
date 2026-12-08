import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { WallMark } from "@/components/Logo";
import { PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Thanks — we got your request",
  robots: { index: false },
};

// Point Google Ads / Meta conversion tracking at this page.
export default function ThankYou() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center">
        <WallMark className="w-32" />
        <h1 className="mt-10 font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-tight">
          Got it. <span className="text-gold">Talk soon.</span>
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-[#d4d6d9]">
          Your estimate request is in. We&apos;ll call you to set up a time to see the project — usually within one business day.
        </p>
        <p className="mt-10 text-steel">Need us sooner?</p>
        <a
          href={site.phoneHref}
          className="mt-3 inline-flex min-h-16 items-center gap-3 rounded-md bg-gold px-8 font-display text-3xl font-bold tracking-wide text-ink hover:bg-gold-dark"
        >
          <PhoneIcon className="h-7 w-7" /> {site.phone}
        </a>
        <Link href="/" className="mt-8 font-semibold text-steel underline-offset-4 hover:text-paper hover:underline">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
