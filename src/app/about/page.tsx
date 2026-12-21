import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { EditorialFooter } from "@/components/EditorialFooter";
import { BRAND } from "@/data/services";

export const metadata = {
  title: "About Us | Anees IT Firm",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#ECEBE9] text-[#161615]">
      <Navbar variant="solid" />
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C81E1E]">
            About {BRAND.name}
          </span>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
            Accelerate Online Success Across Global Amazon Markets
          </h1>
          <p className="text-base sm:text-lg text-[#5C5B57] leading-relaxed">
            Anees IT Firm empowers entrepreneurs worldwide to launch, automate, and
            scale USA Amazon Wholesale FBA, Private Label brands, US LLCs, and Tier-1
            banking infrastructure with 300+ active stores and a 98.2% client retention rate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white p-7 border border-[#161615]/10">
            <div className="text-4xl font-bold">300+</div>
            <div className="text-sm text-[#5C5B57] mt-2">
              Active USA Wholesale &amp; Private Label stores launched and managed.
            </div>
          </div>
          <div className="rounded-2xl bg-white p-7 border border-[#161615]/10">
            <div className="text-4xl font-bold text-[#C81E1E]">98.2%</div>
            <div className="text-sm text-[#5C5B57] mt-2">
              Client retention rate backed by dedicated 1-on-1 account specialists.
            </div>
          </div>
          <div className="rounded-2xl bg-white p-7 border border-[#161615]/10">
            <div className="text-4xl font-bold">18</div>
            <div className="text-sm text-[#5C5B57] mt-2">
              End-to-end A-to-Z services spanning Amazon, US LLCs, Banking &amp; IP.
            </div>
          </div>
        </div>

        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C81E1E] text-white text-sm font-semibold"
          >
            Explore All 18 Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      <EditorialFooter />
    </main>
  );
}
