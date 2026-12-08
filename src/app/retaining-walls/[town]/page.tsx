import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site, towns } from "@/lib/site";
import { FAQ, FeaturedProject, FinalCTA, Gallery, Hero, Process, ServiceArea, Services, TrustStrip, WarningSigns } from "@/components/Sections";

type Props = { params: Promise<{ town: string }> };

export function generateStaticParams() {
  return towns.map((t) => ({ town: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town } = await params;
  const t = towns.find((x) => x.slug === town);
  if (!t) return {};
  return {
    title: `Retaining Walls in ${t.name}, PA`,
    description: `Retaining wall installation and replacement in ${t.name}, PA. Engineered walls over 4 ft with permits handled, plus patios and walkways. Free estimates — call ${site.phone}.`,
    alternates: { canonical: `/retaining-walls/${t.slug}` },
  };
}

export default async function TownPage({ params }: Props) {
  const { town } = await params;
  const t = towns.find((x) => x.slug === town);
  if (!t) notFound();

  return (
    <>
      <Hero town={t.name} />
      <TrustStrip />
      <FeaturedProject />
      <Gallery />
      <Services />
      <WarningSigns />
      <Process />
      <FAQ />
      <ServiceArea current={t.slug} />
      <FinalCTA />
    </>
  );
}
