import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { EditorialFooter } from "@/components/EditorialFooter";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#ECEBE9] text-[#161615] flex flex-col justify-between">
      <Navbar variant="solid" />
      <section className="max-w-xl mx-auto px-6 py-24 text-center space-y-5">
        <span className="font-mono text-xs uppercase tracking-widest text-[#C81E1E]">
          404 — Page Not Found
        </span>
        <h1 className="text-4xl font-semibold tracking-tight">
          The page you requested could not be found.
        </h1>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 rounded-full bg-[#161615] hover:bg-[#C81E1E] text-white text-xs font-semibold transition-colors"
        >
          Return Home
        </Link>
      </section>
      <EditorialFooter />
    </main>
  );
}
