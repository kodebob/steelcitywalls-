import { FAQ, FeaturedProject, FinalCTA, Gallery, Hero, Process, ServiceArea, Services, TrustStrip, WarningSigns } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProject />
      <Gallery />
      <Services />
      <WarningSigns />
      <Process />
      <FAQ />
      <ServiceArea />
      <FinalCTA />
    </>
  );
}
