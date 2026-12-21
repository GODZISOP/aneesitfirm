import { Navbar } from "@/components/Navbar";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { FullCatalogAndProof } from "@/components/FullCatalogAndProof";
import { EditorialFooter } from "@/components/EditorialFooter";

export const metadata = {
  title: "Contact Us | Anees IT Firm",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#ECEBE9] text-[#161615]">
      <Navbar variant="solid" />
      <CinematicHero scrollDistancePx={1500} />
      <FullCatalogAndProof showCatalog={false} showFaq={false} showContactDesk={true} />
      <EditorialFooter />
    </main>
  );
}
