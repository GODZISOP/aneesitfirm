import { PreloaderHero } from "@/components/PreloaderHero";
import { AboutFounderSection } from "@/components/AboutFounderSection";
import { StackedShowcase } from "@/components/StackedShowcase";
import { InteractiveServices } from "@/components/InteractiveServices";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FullCatalogAndProof } from "@/components/FullCatalogAndProof";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { EditorialFooter } from "@/components/EditorialFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full">
      <PreloaderHero />
      <AboutFounderSection />
      <StackedShowcase />
      <InteractiveServices />
      <TestimonialsSection />
      <FullCatalogAndProof showCatalog={false} />
      <CinematicHero scrollDistancePx={1400} />
      <EditorialFooter />
    </main>
  );
}
