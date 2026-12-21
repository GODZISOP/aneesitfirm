import { Navbar } from "@/components/Navbar";
import { FullCatalogAndProof } from "@/components/FullCatalogAndProof";
import { EditorialFooter } from "@/components/EditorialFooter";

export const metadata = {
  title: "All 18 Services | Anees IT Firm",
  description:
    "Explore all 18 A-to-Z Amazon Wholesale FBA, Private Label, US LLC Formation, Banking & Wallets, and Brand Registry services.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#ECEBE9] text-[#161615]">
      <Navbar variant="solid" />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C81E1E]">
          Full-Spectrum E-Commerce &amp; Corporate Solutions
        </span>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mt-3 max-w-3xl">
          Services Built to Scale Global Amazon Brands
        </h1>
        <p className="text-base text-[#5C5B57] mt-4 max-w-2xl leading-relaxed">
          From zero-rejection Seller Central account creation and direct wholesale
          brand approvals to Wyoming/Florida/Texas LLCs and Tier-1 US banking.
        </p>
      </section>
      <FullCatalogAndProof />
      <EditorialFooter />
    </main>
  );
}
