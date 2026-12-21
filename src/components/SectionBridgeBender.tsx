"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function SectionBridgeBender() {
  const wrapRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const apply = () => {
      const el = wrapRef.current;
      if (!el) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduced
        ? 1
        : clamp((vh - rect.top) / (vh * 0.85), 0, 1);

      if (pathRef.current) {
        const cy = lerp(0, 115, p);
        pathRef.current.setAttribute(
          "d",
          `M0,120 Q720,${cy} 1440,120 L1440,120 L0,120 Z`
        );
      }
      if (cardRef.current) {
        const s = lerp(0.82, 1, p);
        const rx = lerp(18, 0, p);
        const y = lerp(45, 0, p);
        const topR = lerp(140, 24, p);
        cardRef.current.style.transform = `translateY(${y}px) scale(${s}) rotateX(${rx}deg)`;
        cardRef.current.style.borderRadius = `${topR}px ${topR}px 24px 24px`;
      }
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(${lerp(1.2, 1, p)})`;
      }
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      className="relative z-20 w-full bg-[#FFFFFF] overflow-hidden"
    >
      {/* Bending SVG Arch Curtain Transition */}
      <div className="w-full leading-none -mb-px bg-[#FFFFFF]">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-24 block"
        >
          <path
            ref={pathRef}
            d="M0,120 Q720,0 1440,120 L1440,120 L0,120 Z"
            fill="#161615"
          />
        </svg>
      </div>

      {/* Dark Stage with Bending Transition Image */}
      <div className="w-full bg-[#161615] text-white py-14 sm:py-20 px-5 sm:px-8">
        <div
          className="max-w-[1320px] mx-auto"
          style={{ perspective: "1400px" }}
        >
          <div
            ref={cardRef}
            className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden border border-white/15 shadow-2xl will-change-transform"
          >
            <img
              ref={imgRef}
              src="/images/card-wholesale.jpg"
              alt="Anees IT Firm — Seamless Section Transition"
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#161615]/85 via-[#161615]/40 to-transparent" />

            <div className="absolute inset-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#C81E1E] text-white text-[10px] sm:text-xs font-mono uppercase tracking-widest">
                02 → 03 · Next Chapter
              </div>

              <div className="max-w-xl space-y-3">
                <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-tight">
                  From Brand Foundation to Full-Scale Global Operations
                </h3>
                <Link
                  href="/services/amazon-wholesale-fba"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/90 hover:text-[#ff6b6b] transition-colors"
                >
                  Explore Wholesale FBA Systems
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
