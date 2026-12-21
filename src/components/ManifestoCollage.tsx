"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ManifestoCollage() {
  const sectionRef = useRef<HTMLElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const img3Ref = useRef<HTMLDivElement>(null);
  const img4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const scrub = (el: HTMLDivElement | null, yFrom: number, yTo: number) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { y: yFrom },
            {
              y: yTo,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        };

        scrub(img1Ref.current, 60, -70);
        scrub(img2Ref.current, 90, -90);
        scrub(img3Ref.current, 45, -60);
        scrub(img4Ref.current, 80, -85);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FFFFFF] text-[#161615] py-24 sm:py-36 lg:py-44 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 relative">
        {/* Desktop Floating Parallax Collage */}
        <div className="hidden md:block">
          <div
            ref={img1Ref}
            className="absolute -top-12 right-8 w-52 lg:w-64 aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-[#161615]/10"
          >
            <img
              src="/images/card-wholesale.jpg"
              alt="Wholesale FBA Inventory"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            ref={img2Ref}
            className="absolute top-1/2 -translate-y-1/2 left-4 lg:left-10 w-48 lg:w-60 aspect-square rounded-xl overflow-hidden shadow-lg border border-[#161615]/10"
          >
            <img
              src="/images/card-llc-banking.jpg"
              alt="US LLC & Tier-1 Banking"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            ref={img3Ref}
            className="absolute -bottom-16 right-12 lg:right-24 w-56 lg:w-72 aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-[#161615]/10"
          >
            <img
              src="/images/card-brand-growth.jpg"
              alt="Private Label & A+ Content"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            ref={img4Ref}
            className="absolute -top-16 left-16 w-40 lg:w-48 aspect-[4/3] rounded-xl overflow-hidden shadow-md border border-[#161615]/10"
          >
            <img
              src="/images/hero-studio.jpg"
              alt="Amazon Seller Central Setup"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Centered Editorial Manifesto Statement */}
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6 py-8 md:py-20">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C81E1E]">
            <span className="w-6 h-[1px] bg-[#C81E1E]" />
            Global E-Commerce Infrastructure
            <span className="w-6 h-[1px] bg-[#C81E1E]" />
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight leading-[1.15] text-[#161615]">
            We build and scale Amazon Wholesale, Private Label, US LLC, and global
            banking systems that let sellers operate from anywhere.
          </h2>

          <p className="text-sm sm:text-base text-[#5C5B57] max-w-lg mx-auto leading-relaxed">
            From zero-rejection Seller Central verification and direct brand LOAs to
            Wyoming, Florida &amp; Texas LLCs and Chase / Bank of America setup.
          </p>

          <div className="pt-2">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#161615] hover:text-[#C81E1E] border-b border-[#161615]/30 hover:border-[#C81E1E] pb-1 transition-colors"
            >
              View A-to-Z Service Directory
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Mobile Collage Grid */}
        <div className="grid grid-cols-2 gap-3 mt-8 md:hidden">
          <div className="aspect-[4/3] rounded-xl overflow-hidden">
            <img
              src="/images/card-wholesale.jpg"
              alt="Wholesale FBA"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden">
            <img
              src="/images/card-llc-banking.jpg"
              alt="US LLC & Banking"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
