import Link from "next/link";
import { BRAND } from "@/data/services";

export function EditorialFooter() {
  return (
    <footer className="relative z-30 w-full bg-[#161615] text-white pt-16 sm:pt-24 overflow-hidden border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-lg bg-white p-1 flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt={BRAND.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-bold uppercase tracking-tight">{BRAND.name}</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#ff6b6b]">
                  {BRAND.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              Helping global entrepreneurs start, automate, and scale USA Amazon
              Wholesale FBA, Private Label, US LLCs, and Tier-1 banking.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              Amazon Growth
            </div>
            <ul className="space-y-2 text-white/75">
              <li>
                <Link href="/services/amazon-account-creation" className="hover:text-white">
                  Amazon Account Creation
                </Link>
              </li>
              <li>
                <Link href="/services/amazon-wholesale-fba" className="hover:text-white">
                  Wholesale Account Management
                </Link>
              </li>
              <li>
                <Link href="/services/amazon-private-label" className="hover:text-white">
                  Private Label Management
                </Link>
              </li>
              <li>
                <Link href="/services/brand-approvals" className="hover:text-white">
                  Brand Approvals (LOA)
                </Link>
              </li>
              <li>
                <Link href="/services/trademark-brand-registry" className="hover:text-white">
                  USPTO Trademark &amp; Registry
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              US LLC &amp; Banking
            </div>
            <ul className="space-y-2 text-white/75">
              <li>
                <Link href="/services/wyoming-llc" className="hover:text-white">
                  Wyoming / Florida / Texas LLC
                </Link>
              </li>
              <li>
                <Link href="/services/chase-bank" className="hover:text-white">
                  Chase &amp; Bank of America
                </Link>
              </li>
              <li>
                <Link href="/services/payoneer-wallet" className="hover:text-white">
                  Payoneer &amp; Wise Setup
                </Link>
              </li>
              <li>
                <Link href="/services/airwallex-wallet" className="hover:text-white">
                  Airwallex &amp; Stripe Setup
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              Pages
            </div>
            <ul className="space-y-2 text-white/75">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  All 18 Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45 border-t border-white/10 pt-6">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span>{BRAND.email} · {BRAND.phonePK}</span>
        </div>
      </div>

      {/* Oversized Bottom Editorial Wordmark (reanimate signature footer) */}
      <div className="w-full px-3 sm:px-6 pt-8 select-none pointer-events-none">
        <div className="text-[15.5vw] font-extrabold tracking-[-0.05em] leading-[0.78] text-white/[0.06] lowercase text-center">
          anees<span className="text-[#C81E1E]/35">.</span>it
        </div>
      </div>
    </footer>
  );
}
