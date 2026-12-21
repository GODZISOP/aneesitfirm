"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "./Navbar";
import { BRAND } from "@/data/services";

export function PreloaderHero() {
  const heroRef = useRef<HTMLElement>(null);
  const wordmarkScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = heroRef.current;
        const wm = wordmarkScrollRef.current;
        if (!el || !wm) return;
        const rect = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, el.offsetHeight)));
        wm.style.transform = `translateX(${(p * 24).toFixed(2)}vw)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[100svh] bg-[#161615] overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Bleed Hero Background (Immediate on Load) */}
      <div className="absolute inset-0 overflow-hidden bg-[#161615]">
        <img
          src="/images/hero-studio.jpg"
          alt="Anees IT Firm — Executive Amazon Scaling Studio"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161615]/85 via-[#161615]/35 to-[#161615]/45" />
      </div>

      {/* Top Overlay Navigation */}
      <div className="relative z-30">
        <Navbar variant="overlay" />
      </div>

      {/* Middle Editorial Callout + Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-24 sm:pt-28 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-white"
      >
        <div className="max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#C81E1E]" />
            USA Wholesale · Private Label · US LLC · Banking
          </div>
          <p className="text-lg sm:text-2xl font-medium leading-snug text-white/95">
            Scale your USA Amazon Wholesale &amp; Private Label empire without borders.
            Turnkey US LLCs, Tier-1 banking, direct brand approvals, and 24/7 store operations.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C81E1E] hover:bg-[#A51616] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Explore 18 Services
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={BRAND.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-medium transition-colors"
            >
              Book Strategy Call
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-6 bg-[#161615]/60 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 sm:px-5 py-3.5 sm:py-4 self-start lg:self-auto w-full sm:w-auto">
          <div>
            <div className="text-lg sm:text-2xl font-bold tracking-tight">300+</div>
            <div className="text-[10px] sm:text-[11px] text-white/70 font-mono uppercase">USA Stores</div>
          </div>
          <div>
            <div className="text-lg sm:text-2xl font-bold tracking-tight text-[#ff5a5a]">
              98.2%
            </div>
            <div className="text-[10px] sm:text-[11px] text-white/70 font-mono uppercase">Retention</div>
          </div>
          <div>
            <div className="text-lg sm:text-2xl font-bold tracking-tight">+345%</div>
            <div className="text-[10px] sm:text-[11px] text-white/70 font-mono uppercase">Rev Growth</div>
          </div>
        </div>
      </motion.div>

      {/* Oversized Bottom Editorial Wordmark (Glides Right on Scroll) */}
      <div className="relative z-20 w-full overflow-hidden px-3 sm:px-6 pb-2 sm:pb-4">
        <div ref={wordmarkScrollRef} className="will-change-transform">
          <div className="flex items-baseline justify-between gap-4 select-none">
            <h1 className="text-[14.5vw] sm:text-[13.8vw] font-extrabold tracking-[-0.05em] leading-[0.84] text-white lowercase">
              anees<span className="text-[#C81E1E]">.</span>it
            </h1>
            <span className="hidden lg:inline-block font-mono text-xs uppercase tracking-[0.25em] text-white/75 pb-3">
              Accelerate Online Success
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
