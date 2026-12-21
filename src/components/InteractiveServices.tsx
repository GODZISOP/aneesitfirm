"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const FEATURED_FOUR = [
  {
    num: "1",
    title: "Amazon Wholesale FBA",
    desc: "Complete wholesale operations: direct brand approvals, genuine supplier invoices, Send-to-Amazon (STA) plans, prep labels, and daily Buy Box management.",
    href: "/services/amazon-wholesale-fba",
  },
  {
    num: "2",
    title: "US LLC & Tier-1 Banking",
    desc: "100% remote Wyoming, Florida & Texas LLC formation with IRS EIN, BOI filing, plus Chase, Bank of America, Wise, Payoneer, Airwallex & Stripe.",
    href: "/services/llc-formation",
  },
  {
    num: "3",
    title: "Private Label & PPC",
    desc: "Helium 10 product hunting, vetted manufacturer sourcing, custom packaging, A+ Content & EBC design, and low-ACoS Amazon PPC campaigns.",
    href: "/services/amazon-private-label",
  },
  {
    num: "4",
    title: "Brand Approvals & USPTO",
    desc: "Fast-track wholesale brand ungating (LOA + paid invoices) in 3–5 days and licensed US attorney USPTO Trademark serial numbers in 2–3 days.",
    href: "/services/brand-approvals",
  },
];

export function InteractiveServices() {
  return (
    <section
      id="services"
      className="relative z-30 w-full bg-[#161615] text-white py-20 sm:py-28 rounded-t-[28px] sm:rounded-t-[40px] border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bold Headline + Copy + Red Pill "View All 18 Services" CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-tight leading-[1.02] text-white">
              WHY SCALE
              <br />
              WITH{" "}
              <span className="text-[#C81E1E]">ANEES IT</span>
              <br />
              FIRM?
            </h2>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-md">
              We handle every layer of your global Amazon business—from Seller
              Central verification and US LLC banking to brand approvals, A+
              Content, and 24/7 store automation.
            </p>

            <p className="text-xs sm:text-sm text-white/55 leading-relaxed max-w-md">
              Explore our 4 core growth pillars here, or view all 18 A-to-Z
              specialized services in our complete directory.
            </p>

            <div className="pt-2">
              <MagneticButton>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full bg-[#C81E1E] hover:bg-[#a51616] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-lg"
                >
                  <span>View All 18 Services</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#161615] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Column: 2x2 Grid of 4 Crisp White Cards with Crimson Number Badges */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {FEATURED_FOUR.map((srv, idx) => (
              <motion.div
                key={srv.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={srv.href}
                  className="group relative h-full rounded-2xl bg-[#FFFFFF] text-[#161615] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-200 border border-transparent hover:border-[#C81E1E]/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight leading-snug pr-2 group-hover:text-[#C81E1E] transition-colors">
                      {srv.title}
                    </h3>
                    <span className="w-8 h-8 rounded-full bg-[#C81E1E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {srv.num}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5C5B57] leading-relaxed">
                    {srv.desc}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
