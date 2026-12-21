import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { SERVICES, BRAND } from "@/data/services";
import { Navbar } from "@/components/Navbar";
import { EditorialFooter } from "@/components/EditorialFooter";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  );

  return (
    <main className="min-h-screen bg-[#ECEBE9] text-[#161615]">
      <Navbar variant="solid" />

      <article className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20">
        {/* Top Breadcrumb + Sibling Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5C5B57] hover:text-[#C81E1E]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Services
          </Link>

          {related.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8E8D8A]">
                {service.category}:
              </span>
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#C81E1E] text-[#161615] hover:text-white border border-[#161615]/10 text-xs font-semibold transition-colors"
                >
                  {r.shortTitle}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* 1. Bold Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#161615]/10 text-xs font-mono uppercase tracking-widest">
              <span className="text-[#C81E1E] font-bold">{service.number}</span>
              <span>/</span>
              <span>{service.category}</span>
              <span>·</span>
              <span className="text-[#C81E1E] font-semibold">{service.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4rem] font-extrabold tracking-tight leading-[1.03] text-[#161615]">
              {service.title}
            </h1>

            <p className="text-xl sm:text-2xl font-semibold text-[#161615]/85 leading-snug">
              {service.tagline}
            </p>

            <p className="text-base sm:text-lg text-[#5C5B57] leading-relaxed max-w-2xl">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C81E1E] hover:bg-[#A51616] text-white text-sm font-bold transition-colors shadow-sm"
              >
                Talk to an Expert on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={BRAND.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#161615] hover:text-white border border-[#161615]/15 text-sm font-semibold transition-colors"
              >
                Book Strategy Call
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[16/11] rounded-3xl overflow-hidden bg-white border border-[#161615]/10 shadow-md">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {service.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-white p-4 sm:p-5 border border-[#161615]/10"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-[#C81E1E]">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-mono uppercase text-[#5C5B57] mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Features & Highlights (Large Editorial Cards) */}
        <section className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C81E1E]">
              Features · Everything You Need
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Seamless Integration &amp; Compliance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.highlights.map((h, i) => (
              <div
                key={h}
                className="rounded-3xl bg-white p-7 sm:p-8 border border-[#161615]/10 flex items-start gap-5 shadow-2xs"
              >
                <span className="w-11 h-11 rounded-2xl bg-[#FDECEC] text-[#C81E1E] font-mono font-bold text-sm flex items-center justify-center shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-[#161615] leading-snug">
                    {h}
                  </h3>
                  <p className="text-sm text-[#5C5B57]">
                    Handled end-to-end by our {BRAND.name} specialists with full verification and compliance checks.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Step-by-Step Execution Process */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C81E1E]">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Launch in {service.process.length} Clear Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl bg-white p-7 border border-[#161615]/10 space-y-3 shadow-2xs"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#FDECEC] font-mono text-xs font-bold text-[#C81E1E]">
                  STEP {step.step}
                </span>
                <h3 className="text-xl font-bold text-[#161615]">{step.title}</h3>
                <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3b. Supported Countries Grid (when present, e.g., Amazon Account Creation) */}
        {service.countries && service.countries.length > 0 && (
          <section className="space-y-8">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C81E1E]">
                Countries We Support
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Helping Sellers Worldwide
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.countries.map((c) => (
                <div
                  key={c.name}
                  className="rounded-2xl bg-white p-6 border border-[#161615]/10 flex items-start justify-between gap-4 shadow-2xs"
                >
                  <div className="space-y-1">
                    <div className="text-lg font-bold text-[#161615] flex items-center gap-2">
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                    </div>
                    <p className="text-sm text-[#5C5B57]">{c.doc}</p>
                  </div>
                  {c.tag && (
                    <span className="px-2.5 py-1 rounded-full bg-[#FDECEC] text-[#C81E1E] text-[10px] font-mono font-semibold shrink-0">
                      {c.tag}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Ready to Scale Banner + Deliverables Checklist */}
        <section className="rounded-[2rem] bg-[#161615] text-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff6b6b]">
              Professional Setup
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Ready to Scale Your Global Business?
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Let our experts handle every compliance step so your {service.title.toLowerCase()} is
              fully operational in days, not weeks.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
                <ShieldCheck className="w-5 h-5 text-[#ff6b6b]" />
                <div className="font-bold text-sm">100% Verified</div>
                <div className="text-xs text-white/65">Amazon Seller Central ready</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1">
                <Zap className="w-5 h-5 text-[#ff6b6b]" />
                <div className="font-bold text-sm">Fast Delivery</div>
                <div className="text-xs text-white/65">Dedicated 1-on-1 support</div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C81E1E] hover:bg-[#a51616] text-white text-sm font-bold transition-colors"
              >
                Get Started on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-white/5 border border-white/10 p-7 sm:p-8 space-y-4">
            <h3 className="text-xl font-bold">Everything Included</h3>
            <ul className="space-y-3.5">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-base text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-[#C81E1E] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Optional Packages / State Options */}
        {service.packages && service.packages.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {service.slug === "llc-formation"
                ? "Choose Your US Formation State"
                : "Available Packages"}
            </h2>
            <div
              className={`grid grid-cols-1 gap-6 ${
                service.packages.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {service.packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="rounded-3xl bg-white p-8 border border-[#161615]/10 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    {pkg.badge && (
                      <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDECEC] text-[#C81E1E] text-xs font-mono font-semibold">
                        {pkg.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold">{pkg.name}</h3>
                    <p className="text-base text-[#5C5B57]">{pkg.summary}</p>
                    <ul className="space-y-2.5 pt-2">
                      {pkg.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm sm:text-base text-[#161615]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {pkg.href ? (
                    <Link
                      href={pkg.href}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#161615] hover:bg-[#C81E1E] text-white text-sm font-bold transition-colors"
                    >
                      {pkg.ctaLabel ?? "View Full Details"}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#161615] hover:bg-[#C81E1E] text-white text-sm font-bold transition-colors"
                    >
                      Order This Package
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5b. Service-Specific FAQs */}
        {service.faqs && service.faqs.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.faqs.map((f) => (
                <div
                  key={f.q}
                  className="rounded-3xl bg-white p-7 border border-[#161615]/10 space-y-2.5"
                >
                  <h3 className="text-lg font-bold text-[#161615]">{f.q}</h3>
                  <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Related Services */}
        {related.length > 0 && (
          <section className="space-y-5 pt-8 border-t border-[#161615]/10">
            <h2 className="text-2xl font-bold">Related Services in {service.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="rounded-2xl bg-white hover:bg-[#161615] hover:text-white p-6 border border-[#161615]/10 transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-[#C81E1E]">{r.number}</div>
                    <div className="text-lg font-bold mt-1">{r.title}</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <EditorialFooter />
    </main>
  );
}
