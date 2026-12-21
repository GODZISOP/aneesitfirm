"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const PATHS = [
  {
    title: "AMAZON WHOLESALE FBA",
    desc: "Starting from zero? We handle brand approvals, genuine supplier invoices, STA shipments, and daily Buy Box management across 300+ USA stores.",
    href: "/services/amazon-wholesale-fba",
    featured: false,
    from: { x: -72, y: -48 },
    offsetClass: "lg:mr-14",
  },
  {
    title: "US LLC & TIER-1 BANKING",
    desc: "Launch 100% remotely with Wyoming, Florida, or Texas LLC + IRS EIN, plus Chase, Bank of America, Wise, Payoneer, Airwallex, and Stripe.",
    href: "/services/llc-formation",
    featured: true,
    from: { x: 72, y: -48 },
    offsetClass: "lg:ml-14",
  },
  {
    title: "PRIVATE LABEL & BRAND IP",
    desc: "Build your proprietary brand with Helium 10 product hunting, A+ Content & EBC, low-ACoS PPC, and USPTO Trademark serials in 2–3 days.",
    href: "/services/amazon-private-label",
    featured: false,
    from: { x: -72, y: -48 },
    offsetClass: "lg:mr-10",
  },
];

export function StackedShowcase() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative z-30 w-full bg-[#FFFFFF] text-[#161615] pt-20 sm:pt-28 pb-0 overflow-hidden border-t border-[#C81E1E]/15">
      {/* Subtle Diagonal Grid Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #C81E1E 1px, transparent 1px), linear-gradient(45deg, #161615 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Top Headline */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#C81E1E] block mb-3">
            Your Growth Roadmap
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold uppercase tracking-tight leading-[1.02] text-[#161615]">
            CHOOSE THE{" "}
            <span className="text-[#C81E1E]">PATH</span>
            <br />
            THAT FITS YOU!
          </h2>
        </motion.div>

        {/* Bottom 2-Column Split: Left Founder Cutout + Speech Bubble | Right 3 Staggered Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Column: Founder Portrait + Speech Bubble */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-start items-end order-2 lg:order-1"
          >
            <div className="relative w-[240px] sm:w-[330px] lg:w-[390px]">
              {/* Speech Bubble */}
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="absolute top-6 -right-2 sm:right-0 z-20 px-4 py-2.5 rounded-2xl rounded-bl-sm bg-[#FFFFFF] border-2 border-[#C81E1E] shadow-md"
              >
                <span className="text-xs sm:text-sm font-extrabold tracking-tight text-[#161615]">
                  Let&apos;s scale!{" "}
                  <span className="text-[#C81E1E]">300+</span>
                </span>
              </motion.div>

              <img
                src="/images/founder.png"
                alt="Anees — Founder of Anees IT Firm"
                className="w-full h-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(200,30,30,0.12)]"
              />
            </div>
          </motion.div>

          {/* Right Column: 3 Staggered Boxes (Top-Left -> Top-Right -> Top-Left) */}
          <div className="lg:col-span-7 space-y-5 pb-14 sm:pb-20 order-1 lg:order-2">
            {PATHS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={
                  prefersReduced
                    ? { opacity: 1, x: 0, y: 0 }
                    : { opacity: 0, x: item.from.x, y: item.from.y }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={item.offsetClass}
              >
                <Link
                  href={item.href}
                  className={`group rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 transition-all duration-200 hover:-translate-y-0.5 ${
                    item.featured
                      ? "bg-[#C81E1E] text-white shadow-[0_20px_45px_-12px_rgba(200,30,30,0.45)] border border-[#C81E1E]"
                      : "bg-[#FFFFFF] text-[#161615] border-2 border-[#161615]/12 hover:border-[#C81E1E] shadow-sm"
                  }`}
                >
                  <div className="sm:w-[38%] shrink-0">
                    <h3
                      className={`text-lg sm:text-xl font-extrabold uppercase tracking-tight leading-snug ${
                        item.featured
                          ? "text-white"
                          : "text-[#161615] group-hover:text-[#C81E1E]"
                      } transition-colors`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex-1 flex items-center justify-between gap-4">
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        item.featured ? "text-white/90" : "text-[#5C5B57]"
                      }`}
                    >
                      {item.desc}
                    </p>
                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        item.featured ? "text-white" : "text-[#C81E1E]"
                      }`}
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
