import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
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

      <article className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#5C5B57] hover:text-[#C81E1E]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Services
          </Link>

          {/* Sibling / Related Services Quick Switcher */}
          {related.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8E8D8A]">
                {service.category}:
              </span>
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="px-3 py-1 rounded-full bg-white hover:bg-[#C81E1E] text-[#161615] hover:text-white border border-[#161615]/10 text-xs font-medium transition-colors"
                >
                  {r.shortTitle}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#161615]/10 text-[11px] font-mono uppercase tracking-widest">
              <span className="text-[#C81E1E] font-bold">{service.number}</span>
              <span>/</span>
              <span>{service.category}</span>
              <span>·</span>
              <span>{service.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              {service.title}
            </h1>

            <p className="text-lg font-medium text-[#161615]/85">
              {service.tagline}
            </p>

            <p className="text-base text-[#5C5B57] leading-relaxed max-w-2xl">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C81E1E] hover:bg-[#A51616] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Get Started on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={BRAND.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#161615] hover:text-white border border-[#161615]/15 text-xs sm:text-sm font-semibold transition-colors"
              >
                Book Free Consultation
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#161615]/10 shadow-md">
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
                  className="rounded-xl bg-white p-4 border border-[#161615]/10"
                >
                  <div className="text-lg sm:text-xl font-bold text-[#161615]">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-mono uppercase text-[#8E8D8A] mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights + Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white p-7 border border-[#161615]/10 space-y-4">
            <h2 className="text-xl font-semibold">Key Highlights</h2>
            <ul className="space-y-3">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-[#5C5B57]">
                  <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#161615] text-white p-7 space-y-4">
            <h2 className="text-xl font-semibold">What You Receive</h2>
            <ul className="space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-[#ff6b6b] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Step-by-Step Process */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Step-by-Step Execution Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-white p-6 border border-[#161615]/10 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#C81E1E]">
                  STEP {step.step}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Packages (Brand Approvals / Trademark) */}
        {service.packages && service.packages.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Available Packages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="rounded-2xl bg-white p-7 border border-[#161615]/10 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    {pkg.badge && (
                      <span className="inline-block px-3 py-1 rounded-full bg-[#FDECEC] text-[#C81E1E] text-xs font-mono font-semibold">
                        {pkg.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-semibold">{pkg.name}</h3>
                    <p className="text-sm text-[#5C5B57]">{pkg.summary}</p>
                    <ul className="space-y-2 pt-2">
                      {pkg.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[#161615]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#161615] hover:bg-[#C81E1E] text-white text-xs font-semibold transition-colors"
                  >
                    Order This Package
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Services */}
        {related.length > 0 && (
          <div className="space-y-5 pt-6 border-t border-[#161615]/10">
            <h2 className="text-xl font-semibold">Related Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="rounded-2xl bg-white hover:bg-[#161615] hover:text-white p-5 border border-[#161615]/10 transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-[#C81E1E]">{r.number}</div>
                    <div className="font-semibold mt-1">{r.title}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <EditorialFooter />
    </main>
  );
}
