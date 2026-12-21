import Link from "next/link";
import { ShieldCheck, Lock, UserCheck, EyeOff, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { EditorialFooter } from "@/components/EditorialFooter";
import { BRAND } from "@/data/services";

export const metadata = {
  title: "Privacy Policy | Anees IT Firm",
  description:
    "Legal & Compliance Privacy Policy for Anees IT Firm. Learn how we protect your Amazon Seller Central credentials, US LLC documentation, and personal data.",
};

const HIGHLIGHTS = [
  {
    icon: EyeOff,
    title: "No Sale of Client Data",
    desc: "We strictly never sell, rent, or trade your personal or business data to advertisers, data brokers, or third parties.",
  },
  {
    icon: ShieldCheck,
    title: "Amazon Account Security",
    desc: "We request only minimum necessary permissions via secondary user delegations or secure tokens, never exposing master credentials.",
  },
  {
    icon: Lock,
    title: "End-to-End Encryption",
    desc: "All identity verification documents and business records are protected with bank-grade TLS 1.3 and AES-256 encryption.",
  },
  {
    icon: UserCheck,
    title: "Client Control & Deletion",
    desc: "You retain full rights to access, rectify, or request permanent deletion of your data at any time upon request.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#ECEBE9] text-[#161615]">
      <Navbar variant="solid" />

      <article className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5C5B57] hover:text-[#C81E1E]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Homepage
          </Link>

          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#C81E1E]">
              Legal &amp; Compliance
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-base sm:text-lg text-[#5C5B57] max-w-3xl leading-relaxed">
              {BRAND.name} (“we,” “our,” or “us”) respects your privacy and is fully
              committed to safeguarding the personal and confidential business
              information you share with us.
            </p>
            <p className="text-xs font-mono uppercase tracking-wider text-[#8E8D8A]">
              Last Updated: October 17, 2026 • Official Firm: {BRAND.name} • Active &amp; Legally Binding
            </p>
          </div>
        </div>

        {/* 4 Highlight Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 border border-[#161615]/10 space-y-3 shadow-2xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDECEC] text-[#C81E1E] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-base">{item.title}</h2>
                <p className="text-xs sm:text-sm text-[#5C5B57] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* 10 Policy Sections */}
        <div className="rounded-3xl bg-white border border-[#161615]/10 p-6 sm:p-10 lg:p-12 space-y-10 text-sm sm:text-base text-[#5C5B57] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">01</span>
              Introduction &amp; Scope of Services
            </h2>
            <p>
              This Privacy Policy explains how {BRAND.name} collects, uses, stores,
              discloses, and protects information when you visit our website,
              interact with our client desk, contact our consulting team, or utilize
              any of our professional e-commerce solutions, including:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-sm text-[#161615]">
              <li>• Amazon Seller Account Setup &amp; Assistance</li>
              <li>• Turnkey Account Management &amp; Automation</li>
              <li>• FBA Wholesale &amp; Private Label Support</li>
              <li>• Product Research &amp; Niche Hunting</li>
              <li>• Brand Approval &amp; Gating Solutions</li>
              <li>• Trademark Registration (USPTO) Assistance</li>
              <li>• Amazon PPC Advertising &amp; Campaign Optimization</li>
              <li>• US LLC Formation (Wyoming, Texas, Florida)</li>
              <li>• US Business Bank &amp; Wallet Setup Assistance</li>
              <li>• Reinstatement &amp; Compliance Consulting</li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">02</span>
              Information We Collect
            </h2>
            <p>
              We collect information directly from you when you submit inquiry forms
              or engage {BRAND.name} for e-commerce and US corporate services:
            </p>
            <div className="space-y-2.5 text-sm">
              <p>
                <strong className="text-[#161615]">A. Contact &amp; Personal Identifiers:</strong>{" "}
                Full name, business email address, phone/WhatsApp number, physical mailing address, and country of residence.
              </p>
              <p>
                <strong className="text-[#161615]">B. Corporate &amp; Legal Entity Documentation:</strong>{" "}
                Company names, LLC structures, Articles of Organization, Operating Agreements, IRS EIN (CP575), and Registered Agent details.
              </p>
              <p>
                <strong className="text-[#161615]">C. Client Identity &amp; Proof of Address:</strong>{" "}
                Government-issued passport or national ID (CNIC / Aadhaar), residential utility bills, and bank statements strictly for KYC &amp; AML compliance.
              </p>
              <p>
                <strong className="text-[#161615]">D. Amazon Seller Central Credentials:</strong>{" "}
                Secondary user invitations, Merchant Token IDs, store URLs, PPC portfolios, and Brand Registry details.
              </p>
            </div>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">03</span>
              Purpose &amp; Lawful Basis of Processing
            </h2>
            <ul className="space-y-2 text-sm">
              <li><strong className="text-[#161615]">Amazon Account Creation &amp; Management:</strong> Preparing registration packets, identity verification, and daily store operations.</li>
              <li><strong className="text-[#161615]">US Corporate LLC Formation:</strong> Filing state formations and securing federal IRS EIN confirmations.</li>
              <li><strong className="text-[#161615]">US Bank Account Setup:</strong> Preparing corporate resolutions and assisting with Chase, Bank of America, Mercury, Relay, Payoneer, Wise, Airwallex, and Stripe onboarding.</li>
              <li><strong className="text-[#161615]">Wholesale Sourcing &amp; Brand Approval:</strong> Securing distributor LOAs, brand ungating, and USPTO trademark filings.</li>
              <li><strong className="text-[#161615]">PPC &amp; Advertising Optimization:</strong> Auditing search terms and optimizing bids to maximize ROAS.</li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">04</span>
              Amazon Account Security &amp; Credential Protection
            </h2>
            <p className="text-sm">
              <strong className="text-[#161615]">Principle of Least Privilege &amp; Secondary User Delegation:</strong>{" "}
              We request access strictly via Amazon&apos;s official User Permissions system so your primary credentials, 2FA OTP, and payout bank accounts remain 100% under your control. All sessions use dedicated static IPs, and access is revoked upon contract completion.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">05</span>
              Data Protection &amp; Safeguards
            </h2>
            <p className="text-sm">
              All traffic is enforced via HTTPS using TLS 1.3 encryption, stored identity documents are sealed with AES-256 encryption, and access is governed by strict role-based access control (RBAC) with audit logging.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">06</span>
              Third-Party Disclosures &amp; No Sale Guarantee
            </h2>
            <p className="text-sm">
              We share information only when strictly necessary with authorized partners—Amazon Services LLC, US state secretaries &amp; IRS/USPTO, licensed banking partners, and registered agent providers.{" "}
              <strong className="text-[#C81E1E]">{BRAND.name}</strong> never sells, rents, or commercializes client data.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">07</span>
              Cookies &amp; Analytics
            </h2>
            <p className="text-sm">
              We use essential session cookies and aggregate analytics to maintain workspace security and improve site performance. You may disable cookies in your browser settings at any time.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">08</span>
              Data Retention, Access &amp; Deletion Rights
            </h2>
            <p className="text-sm">
              You retain the Right to Access, Right to Rectification, Right to Erasure (Deletion), and Right to Withdraw Consent. Submit requests to{" "}
              <a href={`mailto:${BRAND.email}`} className="text-[#C81E1E] font-medium underline">
                {BRAND.email}
              </a>{" "}
              and we will respond within 48 business hours.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">09</span>
              International Cross-Border Data Transfers
            </h2>
            <p className="text-sm">
              In delivering US corporate entities, banking channels, and international Amazon marketplace services, data may be processed in the United States and global cloud centers under strict contractual security safeguards.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161615]">
              <span className="text-[#C81E1E] font-mono mr-2">10</span>
              Contact Information &amp; Privacy Officer
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-[#F5F4F0] rounded-2xl p-5 border border-[#161615]/10">
              <div><strong className="text-[#161615]">Corporate Name:</strong> {BRAND.name}</div>
              <div><strong className="text-[#161615]">Official Email:</strong> {BRAND.email}</div>
              <div><strong className="text-[#161615]">WhatsApp Helpline:</strong> {BRAND.phonePK}</div>
              <div><strong className="text-[#161615]">USA Office:</strong> {BRAND.phoneUS}</div>
            </div>
          </section>
        </div>
      </article>

      <EditorialFooter />
    </main>
  );
}
