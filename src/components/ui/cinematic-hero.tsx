"use client";

import React, { useState } from "react";
import { Phone, Mail, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND, SERVICES } from "@/data/services";

export interface CinematicHeroProps {
  scrollDistancePx?: number;
  className?: string;
}

export function CinematicHero({ className }: CinematicHeroProps) {
  const [phoneForm, setPhoneForm] = useState({
    name: "",
    contact: "",
    service: SERVICES[1]?.title ?? "Wholesale Account Management",
    note: "",
  });
  const [phoneSent, setPhoneSent] = useState(false);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneForm.name.trim() || !phoneForm.contact.trim()) return;
    setPhoneSent(true);
  };

  return (
    <section
      id="mobile-contact"
      className={cn(
        "relative z-30 w-full bg-[#FFFFFF] pt-14 sm:pt-20 pb-0 border-t border-[#C81E1E]/15",
        className
      )}
    >
      {/* Top Intro Heading */}
      <div className="max-w-4xl mx-auto text-center px-5 mb-10 sm:mb-14 space-y-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C81E1E]">
          Mobile Contact Desk · 24/7 Strategist
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#161615]">
          Connect directly,{" "}
          <span className="text-[#C81E1E]">scale globally.</span>
        </h2>
      </div>

      {/* Full-Width Crimson-Charcoal Stage: Left Details | Right Larger iPhone */}
      <div className="w-full bg-gradient-to-br from-[#3A0A0A] via-[#161615] to-[#0D0909] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* LEFT COLUMN: Complete Contact Details & Badges */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-7 text-white">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono uppercase tracking-widest self-start">
                <span className="w-2 h-2 rounded-full bg-[#C81E1E]" />
                ANEES.IT · {BRAND.tagline}
              </div>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
                Direct Strategist Access.
              </h3>

              <p className="text-red-100/80 text-base sm:text-lg leading-relaxed max-w-xl">
                Reach <span className="text-white font-semibold">{BRAND.name}</span>{" "}
                directly for USA Amazon Wholesale FBA, Private Label launch, US
                LLC formation (Wyoming, Florida, Texas), Tier-1 banking, and USPTO
                Brand Registry.
              </p>
            </div>

            {/* Direct Contact Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/12 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C81E1E] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-red-200/75">
                    WhatsApp (PK)
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    {BRAND.phonePK}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${BRAND.phoneUS.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/12 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-red-200/75">
                    USA Office
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    {BRAND.phoneUS}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="sm:col-span-2 flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/12 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-red-200/75">
                    Official Email
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    {BRAND.email}
                  </div>
                </div>
              </a>
            </div>

            {/* Feature Badges Row (No Overlap!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#221010] border border-[#C81E1E]/35">
                <div className="w-9 h-9 rounded-xl bg-[#C81E1E]/25 flex items-center justify-center text-[#ff6b6b] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">48h Custom Growth Plan</p>
                  <p className="text-[11px] text-red-200/70">Free store &amp; niche audit</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#221010] border border-white/15">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">1:1 Dedicated Strategist</p>
                  <p className="text-[11px] text-red-200/70">300+ USA stores scaled</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C81E1E] hover:bg-[#a51616] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Chat on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={BRAND.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Book Calendly Call
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Larger Clean iPhone Mockup with Live Contact Form */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[360px] min-h-[600px] sm:h-[665px] rounded-[2.8rem] sm:rounded-[3.2rem] bg-[#111] p-[7px] sm:p-[8px] shadow-[0_36px_80px_rgba(0,0,0,0.85)] ring-2 ring-[#52525B]">
              <div className="relative w-full h-full bg-[#110909] rounded-[2.7rem] overflow-hidden text-white flex flex-col justify-between pt-12 px-4 sm:px-5 pb-6">
                {/* Dynamic Island */}
                <div className="absolute top-[8px] left-1/2 -translate-x-1/2 w-[108px] h-[28px] bg-black rounded-full z-20 flex items-center justify-end px-3.5">
                  <div className="w-2 h-2 rounded-full bg-[#C81E1E]" />
                </div>

                {/* Crimson Header Glow */}
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#C81E1E]/40 to-transparent pointer-events-none" />

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-white p-0.5 flex items-center justify-center">
                        <img
                          src="/images/logo.png"
                          alt="Anees IT Firm"
                          className="w-full h-full object-contain"
                        />
                      </span>
                      <span className="text-xs font-bold tracking-tight text-white">
                        Contact Anees IT
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[9px] font-mono text-white">
                      24/7 LIVE
                    </span>
                  </div>

                  <div>
                    <p className="text-xl leading-tight font-bold tracking-tight text-white">
                      Book Your Strategy Call
                    </p>
                    <p className="text-[11px] text-red-100/80 mt-0.5">
                      48h custom Amazon &amp; US LLC growth plan.
                    </p>
                  </div>

                  {/* Interactive Contact Form Inside Mobile Screen */}
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                    {phoneSent ? (
                      <div className="py-8 text-center space-y-3">
                        <div className="w-10 h-10 mx-auto rounded-full bg-[#C81E1E] text-white flex items-center justify-center text-base font-bold">
                          ✓
                        </div>
                        <p className="text-sm font-bold text-white">
                          Inquiry Sent!
                        </p>
                        <p className="text-xs text-white/75 leading-snug">
                          Thanks {phoneForm.name}, our strategist will message you
                          shortly.
                        </p>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <a
                            href={BRAND.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-1.5 rounded-full bg-[#C81E1E] text-white text-xs font-semibold"
                          >
                            WhatsApp Now
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setPhoneSent(false);
                              setPhoneForm({
                                name: "",
                                contact: "",
                                service:
                                  SERVICES[1]?.title ??
                                  "Wholesale Account Management",
                                note: "",
                              });
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handlePhoneSubmit} className="space-y-2.5">
                        <input
                          type="text"
                          required
                          value={phoneForm.name}
                          onChange={(e) =>
                            setPhoneForm({ ...phoneForm, name: e.target.value })
                          }
                          placeholder="Full Name *"
                          className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#C81E1E]"
                        />
                        <input
                          type="text"
                          required
                          value={phoneForm.contact}
                          onChange={(e) =>
                            setPhoneForm({ ...phoneForm, contact: e.target.value })
                          }
                          placeholder="WhatsApp or Email *"
                          className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#C81E1E]"
                        />
                        <select
                          value={phoneForm.service}
                          onChange={(e) =>
                            setPhoneForm({ ...phoneForm, service: e.target.value })
                          }
                          className="w-full px-2.5 py-2 rounded-xl bg-[#1d1212] border border-white/15 text-xs text-white focus:outline-none focus:border-[#C81E1E]"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                        <textarea
                          rows={3}
                          value={phoneForm.note}
                          onChange={(e) =>
                            setPhoneForm({ ...phoneForm, note: e.target.value })
                          }
                          placeholder="Your store / budget details..."
                          className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#C81E1E] resize-none"
                        />
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-full bg-[#C81E1E] hover:bg-[#a51616] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Send Inquiry →
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Bottom Store Metric + WhatsApp */}
                <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      300+ USA Stores Scaled
                    </p>
                    <p className="text-[10px] text-red-200/70">
                      98.2% Client Retention
                    </p>
                  </div>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full bg-[#C81E1E] text-[10px] font-bold text-white"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
