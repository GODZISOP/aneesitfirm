"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const STATS = [
  { value: "300+", label: "USA Wholesale Stores" },
  { value: "98.2%", label: "Client Retention" },
  { value: "18+", label: "A-to-Z Services" },
  { value: "250+", label: "Clients Worldwide" },
];

const PILLAR_STRIP = [
  {
    title: "AMAZON WHOLESALE FBA",
    desc: "Direct brand approvals, genuine invoices & daily Buy Box management.",
  },
  {
    title: "US LLC & TIER-1 BANKING",
    desc: "Wyoming, Florida & Texas LLCs with Chase, BofA, Wise & Payoneer.",
  },
  {
    title: "PRIVATE LABEL & A+ CONTENT",
    desc: "Winning product hunting, custom packaging, listing SEO & EBC.",
  },
  {
    title: "USPTO & BRAND REGISTRY",
    desc: "Official USPTO serial numbers in 2–3 days & full listing protection.",
  },
];

export function AboutFounderSection() {
  return (
    <section
      id="about"
      className="relative z-20 w-full bg-[#FFFFFF] text-[#161615] border-t border-[#C81E1E]/15 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
        {/* Main 3-Column Editorial Grid (Left Copy · Center Arch Portrait · Right Stats) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-5"
          >
            <p className="font-serif italic text-xl sm:text-2xl text-[#C81E1E]">
              Hey. I&apos;m Anees,
            </p>

            <h2 className="leading-[0.94] tracking-tight">
              <span className="block text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold uppercase text-[#161615]">
                AN AMAZON
              </span>
              <span className="block font-serif italic text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#C81E1E] my-0.5">
                &amp; E-Commerce
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold uppercase text-[#161615]">
                SCALING FIRM
              </span>
            </h2>

            <p className="font-serif text-base sm:text-lg text-[#5C5B57] leading-relaxed max-w-sm">
              Transforming global sellers into 7-figure Amazon brands — US LLCs,
              Tier-1 banking, direct brand approvals, and full-service FBA growth.
            </p>

            <div className="pt-2">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#C81E1E] hover:bg-[#161615] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Contact Us</span>
                  <span className="w-7 h-7 rounded-full bg-white text-[#C81E1E] flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Center Column: Inverted U-Arch Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[390px] lg:max-w-[440px] aspect-[4/4.6] rounded-b-[220px] rounded-t-2xl bg-gradient-to-b from-[#FDECEC] via-[#FAF6F6] to-[#F5E6E6] border border-[#C81E1E]/15 overflow-hidden flex items-end justify-center shadow-sm">
              {/* Subtle Crimson Arch Ring */}
              <div className="absolute inset-x-6 bottom-6 top-8 rounded-b-[200px] border border-[#C81E1E]/20 pointer-events-none" />
              <img
                src="/images/founder.png"
                alt="Anees — Founder of Anees IT Firm"
                className="relative z-10 w-[92%] h-[94%] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(200,30,30,0.12)]"
              />
            </div>
          </motion.div>

          {/* Right Column: Vertical Editorial Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-7 lg:text-right"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l-2 lg:border-l-0 lg:border-r-2 border-[#C81E1E]/25 pl-4 lg:pl-0 lg:pr-4"
              >
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#161615]">
                  <span className="text-[#C81E1E]">{stat.value.slice(0, 1)}</span>
                  {stat.value.slice(1)}
                </div>
                <div className="font-serif text-xs sm:text-sm text-[#5C5B57] mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom 4-Column Capability Strip */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-[#C81E1E]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C81E1E]/15">
          {PILLAR_STRIP.map((item) => (
            <div key={item.title} className="lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-1.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
                {item.title}
              </h3>
              <p className="font-serif text-sm text-[#5C5B57] leading-snug">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
