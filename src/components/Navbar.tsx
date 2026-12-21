"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/services";

interface NavbarProps {
  variant?: "overlay" | "solid";
}

type SubMenuKey = "bank" | "physical" | "llc" | "management" | "pl";

export function Navbar({ variant = "solid" }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<SubMenuKey, boolean>>({
    bank: false,
    physical: false,
    llc: false,
    management: false,
    pl: false,
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isOverlay = variant === "overlay";

  const toggleMenu = (key: SubMenuKey) =>
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const closeAll = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className={`w-full z-50 transition-colors ${
        isOverlay
          ? "absolute top-0 left-0 text-white"
          : "sticky top-0 bg-[#ECEBE9]/95 backdrop-blur-md border-b border-[#161615]/10 text-[#161615]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" onClick={closeAll} className="flex items-center gap-3 group shrink-0">
          <div
            className={`h-10 w-10 rounded-lg overflow-hidden flex items-center justify-center p-1 transition-transform group-hover:scale-105 ${
              isOverlay
                ? "bg-white/95 shadow-sm"
                : "bg-white border border-[#161615]/10"
            }`}
          >
            <img
              src="/images/logo.png"
              alt={BRAND.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold tracking-tight text-sm sm:text-base uppercase">
              {BRAND.name}
            </span>
            <span
              className={`text-[10px] font-mono tracking-widest uppercase ${
                isOverlay ? "text-white/75" : "text-[#C81E1E]"
              }`}
            >
              {BRAND.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav + Services Nested Mega-Dropdown */}
        <div ref={dropdownRef} className="hidden md:flex items-center relative">
          <nav
            className={`flex items-center gap-1 p-1.5 rounded-full border text-xs font-medium ${
              isOverlay
                ? "bg-[#161615]/85 backdrop-blur-md border-white/15 text-white"
                : "bg-[#161615] border-[#161615]/15 text-white"
            }`}
          >
            <Link
              href="/"
              onClick={closeAll}
              className={`px-4 py-2 rounded-full transition-colors ${
                pathname === "/"
                  ? "bg-white text-[#161615] font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={closeAll}
              className={`px-4 py-2 rounded-full transition-colors ${
                pathname === "/about"
                  ? "bg-white text-[#161615] font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              About Us
            </Link>
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full transition-colors cursor-pointer ${
                servicesOpen || pathname.startsWith("/services")
                  ? "bg-white/15 text-white font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#C81E1E]" : ""
                }`}
              />
            </button>
            <Link
              href="/privacy-policy"
              onClick={closeAll}
              className={`px-4 py-2 rounded-full transition-colors ${
                pathname === "/privacy-policy"
                  ? "bg-white text-[#161615] font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              onClick={closeAll}
              className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                pathname === "/contact"
                  ? "bg-white text-[#C81E1E]"
                  : "bg-[#C81E1E] hover:bg-[#a51616] text-white"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* 2-Column Nested Mega Dropdown (matches reference layout in Dark Charcoal + Crimson Red) */}
          {servicesOpen && (
            <div className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[640px] rounded-2xl bg-[#141414] text-white border border-white/15 shadow-2xl p-4 z-50">
              <div className="grid grid-cols-2 gap-3 items-start text-[13px]">
                {/* Left Column */}
                <div className="space-y-1">
                  <Link
                    href="/services/amazon-account-creation"
                    onClick={closeAll}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <span>Amazon Account Creation</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C81E1E] opacity-0 group-hover:opacity-100" />
                  </Link>

                  {/* Bank Account Creation Expandable */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => toggleMenu("bank")}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer font-medium"
                    >
                      <span>Bank Account Creation</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          openMenus.bank ? "rotate-180 text-[#C81E1E]" : ""
                        }`}
                      />
                    </button>
                    {openMenus.bank && (
                      <div className="px-2 pb-2 space-y-0.5 border-t border-white/10 pt-1.5 text-xs text-white/85">
                        <Link
                          href="/services/payoneer-wallet"
                          onClick={closeAll}
                          className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white"
                        >
                          <span>Payoneer Setup</span>
                          <ArrowUpRight className="w-3 h-3 text-[#C81E1E]" />
                        </Link>
                        <Link
                          href="/services/wise-wallet"
                          onClick={closeAll}
                          className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white"
                        >
                          <span>Wise Setup</span>
                          <ArrowUpRight className="w-3 h-3 text-[#C81E1E]" />
                        </Link>
                        <Link
                          href="/services/airwallex-wallet"
                          onClick={closeAll}
                          className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white"
                        >
                          <span>Airwallex Setup</span>
                          <ArrowUpRight className="w-3 h-3 text-[#C81E1E]" />
                        </Link>
                        <Link
                          href="/services/stripe-setup"
                          onClick={closeAll}
                          className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white"
                        >
                          <span>Stripe Setup</span>
                          <ArrowUpRight className="w-3 h-3 text-[#C81E1E]" />
                        </Link>

                        {/* Nested Physical Bank */}
                        <div className="pt-1 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => toggleMenu("physical")}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer"
                          >
                            <span>Physical Bank</span>
                            <ChevronDown
                              className={`w-3 h-3 transition-transform ${
                                openMenus.physical ? "rotate-180 text-[#C81E1E]" : ""
                              }`}
                            />
                          </button>
                          {openMenus.physical && (
                            <div className="pl-3 space-y-0.5 pb-1">
                              <Link
                                href="/services/chase-bank"
                                onClick={closeAll}
                                className="block px-3 py-1.5 rounded-lg hover:bg-white/10"
                              >
                                Chase Bank
                              </Link>
                              <Link
                                href="/services/bank-of-america"
                                onClick={closeAll}
                                className="block px-3 py-1.5 rounded-lg hover:bg-white/10"
                              >
                                Bank of America
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* LLC Formation Expandable */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => toggleMenu("llc")}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer font-medium"
                    >
                      <span>LLC Formation</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          openMenus.llc ? "rotate-180 text-[#C81E1E]" : ""
                        }`}
                      />
                    </button>
                    {openMenus.llc && (
                      <div className="px-2 pb-2 space-y-0.5 border-t border-white/10 pt-1.5 text-xs text-white/85">
                        <Link
                          href="/services/llc-formation"
                          onClick={closeAll}
                          className="block px-3 py-2 rounded-lg hover:bg-white/10"
                        >
                          ★ Overview &amp; All States
                        </Link>
                        <Link
                          href="/services/wyoming-llc"
                          onClick={closeAll}
                          className="block px-3 py-2 rounded-lg hover:bg-white/10"
                        >
                          Wyoming LLC
                        </Link>
                        <Link
                          href="/services/florida-llc"
                          onClick={closeAll}
                          className="block px-3 py-2 rounded-lg hover:bg-white/10"
                        >
                          Florida LLC
                        </Link>
                        <Link
                          href="/services/texas-llc"
                          onClick={closeAll}
                          className="block px-3 py-2 rounded-lg hover:bg-white/10"
                        >
                          Texas LLC
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-1">
                  {/* Account Management Expandable */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => toggleMenu("management")}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer font-medium"
                    >
                      <span>Account Management</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          openMenus.management ? "rotate-180 text-[#C81E1E]" : ""
                        }`}
                      />
                    </button>
                    {openMenus.management && (
                      <div className="px-2 pb-2 space-y-0.5 border-t border-white/10 pt-1.5 text-xs text-white/85">
                        <Link
                          href="/services/amazon-wholesale-fba"
                          onClick={closeAll}
                          className="block px-3 py-2 rounded-lg hover:bg-white/10"
                        >
                          Wholesale Account Management
                        </Link>

                        {/* Nested Private Label Management */}
                        <div className="pt-1 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => toggleMenu("pl")}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer"
                          >
                            <span>Private Label Management</span>
                            <ChevronDown
                              className={`w-3 h-3 transition-transform ${
                                openMenus.pl ? "rotate-180 text-[#C81E1E]" : ""
                              }`}
                            />
                          </button>
                          {openMenus.pl && (
                            <div className="pl-3 space-y-0.5 pb-1">
                              <Link
                                href="/services/amazon-private-label"
                                onClick={closeAll}
                                className="block px-3 py-1.5 rounded-lg hover:bg-white/10"
                              >
                                Private Label Overview
                              </Link>
                              <Link
                                href="/services/a-content-ebc"
                                onClick={closeAll}
                                className="block px-3 py-1.5 rounded-lg hover:bg-white/10"
                              >
                                A+ Content &amp; EBC
                              </Link>
                              <Link
                                href="/services/amazon-ppc-advertising"
                                onClick={closeAll}
                                className="block px-3 py-1.5 rounded-lg hover:bg-white/10"
                              >
                                Amazon PPC Advertising
                              </Link>
                              <Link
                                href="/services/product-hunting"
                                onClick={closeAll}
                                className="block px-3 py-1.5 rounded-lg hover:bg-white/10"
                              >
                                Product Hunting &amp; Sourcing
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/services/brand-approvals"
                    onClick={closeAll}
                    className="block px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    Brand Approval
                  </Link>

                  <Link
                    href="/services/trademark-brand-registry"
                    onClick={closeAll}
                    className="block px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    Trademark &amp; Brand Registry
                  </Link>
                </div>
              </div>

              {/* Footer Row inside Dropdown */}
              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between px-2">
                <span className="text-[11px] font-mono text-white/50">
                  18 A-to-Z Amazon &amp; US Corporate Services
                </span>
                <Link
                  href="/services"
                  onClick={closeAll}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff6b6b] hover:text-white transition-colors"
                >
                  View All 18 Services
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg border border-current/20"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#141414] text-white px-5 py-6 space-y-3 border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <Link href="/" onClick={closeAll} className="block py-1.5 font-medium">
            Home
          </Link>
          <Link href="/about" onClick={closeAll} className="block py-1.5 font-medium">
            About Us
          </Link>
          <Link href="/services" onClick={closeAll} className="block py-1.5 font-medium text-[#ff6b6b]">
            All Services (18)
          </Link>
          <Link href="/services/amazon-account-creation" onClick={closeAll} className="block py-1 text-sm text-white/80 pl-3">
            Amazon Account Creation
          </Link>
          <Link href="/services/amazon-wholesale-fba" onClick={closeAll} className="block py-1 text-sm text-white/80 pl-3">
            Wholesale FBA Management
          </Link>
          <Link href="/services/llc-formation" onClick={closeAll} className="block py-1 text-sm text-white/80 pl-3">
            US LLC Formation (WY / FL / TX)
          </Link>
          <Link href="/services/chase-bank" onClick={closeAll} className="block py-1 text-sm text-white/80 pl-3">
            Banking &amp; Wallets (Payoneer, Wise, Chase)
          </Link>
          <Link href="/services/brand-approvals" onClick={closeAll} className="block py-1 text-sm text-white/80 pl-3">
            Brand Approvals &amp; USPTO Trademark
          </Link>
          <Link href="/privacy-policy" onClick={closeAll} className="block py-1.5 font-medium">
            Privacy Policy
          </Link>
          <Link
            href="/contact"
            onClick={closeAll}
            className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 rounded-full bg-[#C81E1E] text-white text-xs font-semibold mt-2"
          >
            Contact Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
