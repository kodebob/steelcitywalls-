import { FAQ, FeaturedProject, FinalCTA, Gallery, Hero, HowWeBuild, Process, ServiceArea, Services, TrustStrip, WarningSigns } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProject />
      <Gallery />
      <Services />
      <HowWeBuild />
      <WarningSigns />
      <Process />
      <FAQ />
      <ServiceArea />
      <FinalCTA />
    </>
  );
}
