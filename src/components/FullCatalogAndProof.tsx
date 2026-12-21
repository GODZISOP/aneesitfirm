"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Plus, Minus, CheckCircle2, Phone, Mail } from "lucide-react";
import {
  SERVICES,
  FAQS,
  BRAND,
  type ServiceCategory,
} from "@/data/services";

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Amazon Growth",
  "Banking & Wallets",
  "US LLC Formation",
  "Brand & IP",
];

// Exact 7 flagship pillars shown on /services "All" view (sub-services stay in Navbar dropdown & quick-pills)
const FLAGSHIP_SLUGS = [
  "amazon-account-creation",
  "payoneer-wallet",
  "chase-bank",
  "llc-formation",
  "amazon-wholesale-fba",
  "brand-approvals",
  "trademark-brand-registry",
];

const CARD_OVERRIDES: Record<
  string,
  { title: string; badge: string; desc?: string; image?: string }
> = {
  "payoneer-wallet": {
    title: "Bank Account Creation",
    badge: "Payoneer · Wise · Airwallex · Stripe",
    desc: "Verified global digital wallets and payout accounts—Payoneer, Wise, Airwallex, and Stripe—audited for Amazon Seller Central compliance.",
    image: "/images/srv-banking.jpg",
  },
  "chase-bank": {
    title: "Physical Bank",
    badge: "Chase · Bank of America",
    desc: "100% remote Tier-1 US physical business banking (Chase Bank & Bank of America) with high wire limits, corporate cards, and zero rolling reserves.",
    image: "/images/srv-banking.jpg",
  },
  "llc-formation": {
    title: "LLC Formation",
    badge: "Wyoming · Florida · Texas",
    desc: "Complete 100% online US LLC formation with state filing, IRS EIN, 1-year Registered Agent, commercial US address, and FinCEN BOI filing.",
    image: "/images/srv-llc.jpg",
  },
  "amazon-wholesale-fba": {
    title: "Account Management",
    badge: "Wholesale · Private Label · PPC",
    desc: "Full-service Amazon Wholesale FBA and Private Label management—brand approvals, sourcing, A+ Content & EBC, PPC ads, and daily store operations.",
    image: "/images/srv-growth.jpg",
  },
  "brand-approvals": {
    title: "Brand Approval",
    badge: "LOA + Paid Invoices",
    image: "/images/srv-brand.jpg",
  },
};

const SUB_LINKS: Record<string, { label: string; href: string }[]> = {
  "payoneer-wallet": [
    { label: "Payoneer", href: "/services/payoneer-wallet" },
    { label: "Wise", href: "/services/wise-wallet" },
    { label: "Airwallex", href: "/services/airwallex-wallet" },
    { label: "Stripe", href: "/services/stripe-setup" },
  ],
  "chase-bank": [
    { label: "Chase Bank", href: "/services/chase-bank" },
    { label: "Bank of America", href: "/services/bank-of-america" },
  ],
  "llc-formation": [
    { label: "Wyoming LLC", href: "/services/wyoming-llc" },
    { label: "Florida LLC", href: "/services/florida-llc" },
    { label: "Texas LLC", href: "/services/texas-llc" },
  ],
  "amazon-wholesale-fba": [
    { label: "Wholesale FBA", href: "/services/amazon-wholesale-fba" },
    { label: "Private Label", href: "/services/amazon-private-label" },
    { label: "A+ Content", href: "/services/a-content-ebc" },
    { label: "Amazon PPC", href: "/services/amazon-ppc-advertising" },
    { label: "Product Hunting", href: "/services/product-hunting" },
  ],
};

export function FullCatalogAndProof({
  previewMode = false,
  showContactDesk = false,
  showFaq = true,
  showCatalog = true,
}: {
  previewMode?: boolean;
  showContactDesk?: boolean;
  showFaq?: boolean;
  showCatalog?: boolean;
}) {
  const [filter, setFilter] = useState<"All" | ServiceCategory>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Wholesale Account Management",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const flagshipServices = SERVICES.filter((s) =>
    FLAGSHIP_SLUGS.includes(s.slug)
  );

  const filteredServices =
    filter === "All"
      ? flagshipServices
      : flagshipServices.filter((s) => s.category === filter);

  const visibleServices = previewMode
    ? filteredServices.slice(0, 6)
    : filteredServices;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Editorial Services Hub */}
      {showCatalog && (
        <section className="relative z-30 w-full bg-[#FFFFFF] text-[#161615] py-16 sm:py-24 border-t border-[#161615]/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C81E1E]">
                  Core Pillars &amp; Specialized Sub-Services
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                  Choose a Service Pillar
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === "All"
                      ? flagshipServices.length
                      : flagshipServices.filter((s) => s.category === cat).length;
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilter(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#C81E1E] text-white"
                          : "bg-[#F5F4F0] text-[#5C5B57] hover:bg-[#161615] hover:text-white"
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleServices.map((srv) => {
                const subLinks = SUB_LINKS[srv.slug] ?? [];
                const ov = CARD_OVERRIDES[srv.slug];
                const displayTitle = ov?.title ?? srv.title;
                const displayBadge = ov?.badge ?? srv.badge;
                const displayDesc = ov?.desc ?? srv.description;
                const displayImage = ov?.image ?? srv.image;
                return (
                  <div
                    key={srv.slug}
                    className="group rounded-3xl bg-[#F5F4F0] hover:bg-[#161615] hover:text-white border border-[#161615]/10 overflow-hidden transition-colors duration-200 flex flex-col justify-between shadow-sm"
                  >
                    {/* Visual 3D White & Red Image Header */}
                    <Link
                      href={`/services/${srv.slug}`}
                      className="block relative aspect-[16/9] overflow-hidden bg-white border-b border-[#161615]/10"
                    >
                      <img
                        src={displayImage}
                        alt={displayTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#C81E1E] text-white text-[10px] font-mono uppercase tracking-wider shadow-sm">
                        {srv.category}
                      </div>
                      <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#161615] text-white text-[10px] font-mono font-semibold shadow-sm">
                        {displayBadge}
                      </div>
                      {srv.metrics[0] && (
                        <div className="absolute bottom-3 left-3.5 px-3 py-1 rounded-full bg-white/95 border border-[#161615]/10 text-[#161615] shadow-sm">
                          <span className="text-sm font-bold text-[#C81E1E]">{srv.metrics[0].value}</span>{" "}
                          <span className="text-[10px] font-mono uppercase text-[#5C5B57]">
                            {srv.metrics[0].label}
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <Link href={`/services/${srv.slug}`}>
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight group-hover:text-white transition-colors">
                            {displayTitle}
                          </h3>
                        </Link>
                        <p className="text-sm text-[#5C5B57] group-hover:text-white/75 leading-relaxed line-clamp-3">
                          {displayDesc}
                        </p>

                        {/* Related Sub-Services Pills */}
                        {subLinks.length > 0 && (
                          <div className="pt-2 flex flex-wrap gap-1.5">
                            {subLinks.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="px-2.5 py-1 rounded-full bg-white group-hover:bg-white/10 text-[#161615] group-hover:text-white border border-[#161615]/10 group-hover:border-white/15 text-[11px] font-medium hover:border-[#C81E1E] transition-colors"
                              >
                                {sub.label} ↗
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      <Link
                        href={`/services/${srv.slug}`}
                        className="pt-4 border-t border-[#161615]/10 group-hover:border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#C81E1E] group-hover:text-[#ff6b6b]"
                      >
                        <span>Explore Full Details</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Editorial FAQ + Optional Contact Desk */}
      {showFaq && (
        <section
          id="contact"
          className="relative z-30 w-full bg-[#FFFFFF] text-[#161615] py-20 sm:py-28 border-t border-[#161615]/10"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C81E1E]">
                  FAQ
                </span>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-sm text-[#5C5B57] max-w-sm leading-relaxed">
                  Everything you need to know about launching Amazon Wholesale FBA,
                  Private Label, US LLC formation, and global banking.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#161615]/10 border-y border-[#161615]/10">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-base sm:text-lg font-medium">
                          {faq.q}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#ECEBE9] flex items-center justify-center shrink-0">
                          {isOpen ? (
                            <Minus className="w-4 h-4 text-[#C81E1E]" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-sm text-[#5C5B57] leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {showContactDesk && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl bg-[#161615] text-white p-6 sm:p-10 lg:p-12">
                <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff6b6b]">
                      Become a Best Seller
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                      Start &amp; Scale Your Amazon Empire Today
                    </h2>
                    <p className="text-sm text-white/75 leading-relaxed">
                      Connect with our strategists for a free 48-hour growth audit and
                      turnkey launch roadmap.
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <a
                      href={`tel:${BRAND.phoneUS.replace(/[^+\d]/g, "")}`}
                      className="flex items-center gap-3 text-white/85 hover:text-white"
                    >
                      <Phone className="w-4 h-4 text-[#C81E1E]" />
                      <span>{BRAND.phoneUS} (USA)</span>
                    </a>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-white/85 hover:text-white"
                    >
                      <Phone className="w-4 h-4 text-[#C81E1E]" />
                      <span>{BRAND.phonePK} (WhatsApp)</span>
                    </a>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="flex items-center gap-3 text-white/85 hover:text-white"
                    >
                      <Mail className="w-4 h-4 text-[#C81E1E]" />
                      <span>{BRAND.email}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
                  {submitted ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                      <CheckCircle2 className="w-12 h-12 text-[#C81E1E]" />
                      <h3 className="text-2xl font-semibold">Inquiry Received</h3>
                      <p className="text-sm text-white/75 max-w-md">
                        Thank you, {formState.name}. Our team will review your request for{" "}
                        <span className="text-white font-medium">{formState.service}</span>{" "}
                        and reach out within 24 hours.
                      </p>
                      <a
                        href={BRAND.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C81E1E] text-white text-xs font-semibold"
                      >
                        Chat Immediately on WhatsApp
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) =>
                              setFormState({ ...formState, name: e.target.value })
                            }
                            placeholder="Your name"
                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C81E1E]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({ ...formState, email: e.target.value })
                            }
                            placeholder="you@company.com"
                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C81E1E]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                            WhatsApp / Phone
                          </label>
                          <input
                            type="tel"
                            value={formState.phone}
                            onChange={(e) =>
                              setFormState({ ...formState, phone: e.target.value })
                            }
                            placeholder="+92 / +1 ..."
                            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C81E1E]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                            Service Needed
                          </label>
                          <select
                            value={formState.service}
                            onChange={(e) =>
                              setFormState({ ...formState, service: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#222220] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C81E1E]"
                          >
                            {SERVICES.map((s) => (
                              <option key={s.slug} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                          Project Details
                        </label>
                        <textarea
                          rows={3}
                          value={formState.message}
                          onChange={(e) =>
                            setFormState({ ...formState, message: e.target.value })
                          }
                          placeholder="Tell us about your target marketplace, budget, or current store..."
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C81E1E]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C81E1E] hover:bg-[#A51616] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Send Message
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
