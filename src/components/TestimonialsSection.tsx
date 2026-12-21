"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/services";
import Link from "next/link";

interface GlobeClient {
  index: string;
  name: string;
  role: string;
  location: string;
  country: string;
  quote: string;
  lat: number;
  lon: number;
  ringColor: string;
  initials: string;
  avatar: string;
}

const GLOBE_CLIENTS: GlobeClient[] = [
  {
    index: "01",
    name: TESTIMONIALS[0].name,
    role: "Amazon Wholesale Partner",
    location: "Austin, Texas",
    country: "US",
    quote: TESTIMONIALS[0].quote,
    lat: 32,
    lon: -97,
    ringColor: "#C81E1E",
    initials: "AW",
    avatar: "/images/clients/client-1.jpg",
  },
  {
    index: "02",
    name: TESTIMONIALS[1].name,
    role: "Wholesale FBA Seller",
    location: "London",
    country: "UK",
    quote: TESTIMONIALS[1].quote,
    lat: 46,
    lon: -8,
    ringColor: "#F59E0B",
    initials: "BJ",
    avatar: "/images/clients/client-2.jpg",
  },
  {
    index: "03",
    name: TESTIMONIALS[2].name,
    role: "Private Label Brand Owner",
    location: "Dubai",
    country: "UAE",
    quote: TESTIMONIALS[2].quote,
    lat: 12,
    lon: 54,
    ringColor: "#10B981",
    initials: "RF",
    avatar: "/images/clients/client-3.jpg",
  },
  {
    index: "04",
    name: TESTIMONIALS[3].name,
    role: "USA Store Automation",
    location: "Cape Town",
    country: "ZA",
    quote: TESTIMONIALS[3].quote,
    lat: -30,
    lon: 20,
    ringColor: "#3B82F6",
    initials: "WM",
    avatar: "/images/clients/client-1.jpg",
  },
  {
    index: "05",
    name: "Hamza Tariq",
    role: "US LLC & Chase Banking",
    location: "São Paulo",
    country: "BR",
    quote:
      "Wyoming LLC, EIN, and Chase Business setup were completed remotely without a single rejection. Our payouts run smoothly every week.",
    lat: -24,
    lon: -48,
    ringColor: "#C81E1E",
    initials: "HT",
    avatar: "/images/clients/client-2.jpg",
  },
  {
    index: "06",
    name: "Saad Mansoor",
    role: "Brand Registry & A+ Content",
    location: "Sydney",
    country: "AU",
    quote:
      "Got our USPTO serial number in 3 days and unlocked Amazon Brand Registry + A+ Content, lifting listing conversion significantly.",
    lat: -32,
    lon: 146,
    ringColor: "#161615",
    initials: "SM",
    avatar: "/images/clients/client-3.jpg",
  },
];

// Compact continental bounding-box + ellipse land check for authentic 3D Earth continents
function isLand(lat: number, lon: number): boolean {
  // North America
  if (lat >= 15 && lat <= 70 && lon >= -165 && lon <= -55) {
    if (lat > 52 && lon > -140 && lon < -60) return true;
    if (lat >= 25 && lat <= 52 && lon >= -125 && lon <= -68) {
      if (lon < -82 || lat > 30) return true;
    }
    if (lat >= 15 && lat < 28 && lon >= -108 && lon <= -86) return true;
  }
  // Greenland
  if (lat >= 60 && lat <= 82 && lon >= -52 && lon <= -18) return true;
  // South America
  if (lat >= -54 && lat <= 12 && lon >= -81 && lon <= -35) {
    const centerLon = -58 + (lat + 15) * 0.18;
    const halfWidth = lat > -15 ? 21 : Math.max(4, 21 - (-15 - lat) * 0.45);
    if (Math.abs(lon - centerLon) <= halfWidth) return true;
  }
  // Europe
  if (lat >= 36 && lat <= 70 && lon >= -10 && lon <= 45) {
    if (lat <= 58 || lon >= 5) return true;
  }
  // Africa
  if (lat >= -34 && lat <= 36 && lon >= -17 && lon <= 51) {
    if (lat >= 5 && lon >= -16 && lon <= 49) return true;
    if (lat < 5 && lon >= 9 && lon <= 41) {
      const shrink = (-lat) * 0.35;
      if (lon >= 11 + shrink * 0.3 && lon <= 40 - shrink * 0.4) return true;
    }
  }
  // Asia & Middle East
  if (lat >= 8 && lat <= 73 && lon >= 38 && lon <= 145) {
    if (lat >= 22 && lon >= 42 && lon <= 135) return true;
    if (lat >= 8 && lat < 24 && lon >= 68 && lon <= 108) return true; // India & SE Asia
    if (lat >= 12 && lat < 30 && lon >= 38 && lon <= 58) return true; // Arabian Peninsula
    if (lat >= 30 && lat <= 45 && lon >= 130 && lon <= 144) return true; // Japan
  }
  // Australia
  if (lat >= -38 && lat <= -12 && lon >= 114 && lon <= 153) return true;
  return false;
}

function buildContinentDots() {
  const land: { x: number; y: number; z: number }[] = [];
  const ocean: { x: number; y: number; z: number }[] = [];

  for (let lat = -84; lat <= 84; lat += 3) {
    const latRad = (lat * Math.PI) / 180;
    const stepLon = Math.max(3, Math.round(3 / Math.max(0.25, Math.cos(latRad))));
    for (let lon = -180; lon < 180; lon += stepLon) {
      const lonRad = (lon * Math.PI) / 180;
      const x = Math.cos(latRad) * Math.sin(lonRad);
      const y = -Math.sin(latRad);
      const z = Math.cos(latRad) * Math.cos(lonRad);
      if (isLand(lat, lon)) {
        land.push({ x, y, z });
      } else if (lat % 6 === 0 && lon % 6 === 0) {
        ocean.push({ x, y, z });
      }
    }
  }
  return { land, ocean };
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const rotYRef = useRef(0.35);
  const targetRotYRef = useRef(0.35);
  const tiltXRef = useRef(0.22);
  const targetTiltXRef = useRef(0.22);
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    lastX: number;
    lastY: number;
  }>({ active: false, moved: false, lastX: 0, lastY: 0 });

  const { land, ocean } = useMemo(() => buildContinentDots(), []);

  useEffect(() => {
    const lonRad = (GLOBE_CLIENTS[active].lon * Math.PI) / 180;
    targetRotYRef.current = -lonRad;
  }, [active]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % GLOBE_CLIENTS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      if (!reduced && !dragRef.current.active) {
        targetRotYRef.current += 0.002;
      }
      rotYRef.current += (targetRotYRef.current - rotYRef.current) * 0.08;
      tiltXRef.current += (targetTiltXRef.current - tiltXRef.current) * 0.08;

      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.41;
      const tiltX = tiltXRef.current;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosY = Math.cos(rotYRef.current);
      const sinY = Math.sin(rotYRef.current);

      // Subtle atmospheric red rim glow on white
      const glow = ctx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r * 1.12);
      glow.addColorStop(0, "rgba(255,255,255,0)");
      glow.addColorStop(0.84, "rgba(200,30,30,0.09)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
      ctx.fill();

      // Subtle sphere surface shading + crisp red Earth outline
      const sphereBg = ctx.createRadialGradient(
        cx - r * 0.25,
        cy - r * 0.25,
        r * 0.1,
        cx,
        cy,
        r
      );
      sphereBg.addColorStop(0, "rgba(255,255,255,0.95)");
      sphereBg.addColorStop(1, "rgba(200,30,30,0.05)");
      ctx.fillStyle = sphereBg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(200,30,30,0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Faint ocean grid dots
      for (let i = 0; i < ocean.length; i++) {
        const d = ocean[i];
        const x1 = d.x * cosY - d.z * sinY;
        const z1 = d.x * sinY + d.z * cosY;
        const y2 = d.y * cosX - z1 * sinX;
        const z2 = d.y * sinX + z1 * cosX;
        if (z2 > 0.05) {
          ctx.fillStyle = "rgba(22,22,21,0.08)";
          ctx.beginPath();
          ctx.arc(cx + x1 * r, cy + y2 * r, 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // High-density Crimson Red continental land dots
      for (let i = 0; i < land.length; i++) {
        const d = land[i];
        const x1 = d.x * cosY - d.z * sinY;
        const z1 = d.x * sinY + d.z * cosY;
        const y2 = d.y * cosX - z1 * sinX;
        const z2 = d.y * sinX + z1 * cosX;

        if (z2 > -0.1) {
          const alpha = Math.max(0.2, Math.min(0.95, (z2 + 0.1) * 0.95));
          ctx.fillStyle = `rgba(200,30,30,${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(cx + x1 * r, cy + y2 * r, z2 > 0.35 ? 1.8 : 1.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Position interactive client pins on the Earth
      GLOBE_CLIENTS.forEach((client, idx) => {
        const btn = pinsRef.current[idx];
        if (!btn) return;
        const lat = (client.lat * Math.PI) / 180;
        const lon = (client.lon * Math.PI) / 180;

        const px = Math.cos(lat) * Math.sin(lon);
        const py = -Math.sin(lat);
        const pz = Math.cos(lat) * Math.cos(lon);

        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const screenX = cx + x1 * r;
        const screenY = cy + y2 * r;
        const visible = z2 > -0.05;

        btn.style.transform = `translate3d(${screenX}px, ${screenY}px, 0) translate(-50%, -50%) scale(${
          idx === active ? 1.15 : visible ? 0.94 : 0.65
        })`;
        btn.style.opacity = visible ? (idx === active ? "1" : "0.88") : "0.18";
        btn.style.zIndex = idx === active ? "30" : visible ? "20" : "5";
      });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [land, ocean, active]);

  const current = GLOBE_CLIENTS[active];
  const prev = () =>
    setActive((i) => (i - 1 + GLOBE_CLIENTS.length) % GLOBE_CLIENTS.length);
  const next = () => setActive((i) => (i + 1) % GLOBE_CLIENTS.length);

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative z-30 w-full bg-[#FFFFFF] text-[#161615] py-20 sm:py-28 border-t border-[#C81E1E]/15 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive Drag-to-Rotate 3D Continental Earth */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center gap-3">
            <div
              onPointerDown={(e) => {
                dragRef.current = {
                  active: true,
                  moved: false,
                  lastX: e.clientX,
                  lastY: e.clientY,
                };
                setPaused(true);
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active) return;
                const dx = e.clientX - dragRef.current.lastX;
                const dy = e.clientY - dragRef.current.lastY;
                if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                  dragRef.current.moved = true;
                }
                targetRotYRef.current += dx * 0.009;
                targetTiltXRef.current = Math.max(
                  -0.65,
                  Math.min(0.65, targetTiltXRef.current + dy * 0.006)
                );
                dragRef.current.lastX = e.clientX;
                dragRef.current.lastY = e.clientY;
              }}
              onPointerUp={() => {
                dragRef.current.active = false;
              }}
              onPointerLeave={() => {
                dragRef.current.active = false;
              }}
              className="relative w-full max-w-[320px] sm:max-w-[430px] lg:max-w-[490px] aspect-square cursor-grab active:cursor-grabbing select-none touch-pan-y"
            >
              <canvas
                ref={canvasRef}
                className="w-full h-full block"
                aria-label="Global client locations globe — drag to rotate"
              />

              {GLOBE_CLIENTS.map((client, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={client.index}
                    ref={(el) => {
                      pinsRef.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => {
                      if (!dragRef.current.moved) setActive(idx);
                    }}
                    aria-label={`View review from ${client.name} in ${client.location}`}
                    style={{
                      borderColor: isSelected ? "#C81E1E" : client.ringColor,
                      boxShadow: isSelected
                        ? "0 0 24px rgba(200,30,30,0.45)"
                        : "0 4px 12px rgba(22,22,21,0.12)",
                    }}
                    className={`absolute top-0 left-0 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full border-[2.5px] sm:border-[3px] overflow-hidden cursor-pointer transition-opacity duration-200 bg-white ${
                      isSelected ? "ring-4 ring-[#C81E1E]/25" : ""
                    }`}
                  >
                    <img
                      src={client.avatar}
                      alt={client.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8E8D8A]">
              Drag Earth to rotate · Click any pin
            </span>
          </div>

          {/* Right Column: Editorial Heading + White/Red Review Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C81E1E]">
                Trusted on Every Continent
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#161615]">
                What customers say,
                <br />
                from where they say it.
              </h2>
            </div>

            {/* Stats + Read All CTA */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#5C5B57]">
              <span>
                <strong className="text-[#161615]">250+</strong> reviews
              </span>
              <span className="text-[#161615]/20">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-[#C81E1E] text-[#C81E1E]" />
                <strong className="text-[#161615]">4.9</strong> average
              </span>
              <span className="text-[#161615]/20">|</span>
              <span>
                <strong className="text-[#161615]">6+</strong> marketplaces
              </span>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C81E1E] text-white hover:bg-[#161615] text-xs font-semibold transition-colors"
              >
                Explore Services
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Clean Light Review Card with Crimson Accent */}
            <div className="rounded-2xl bg-[#F5F4F0] border border-[#C81E1E]/20 p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Quote className="w-5 h-5 text-[#C81E1E]/35" />
                  <div className="flex items-center gap-1 text-[#C81E1E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#5C5B57]">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={prev}
                    className="p-1.5 rounded-full hover:bg-[#C81E1E]/10 text-[#161615] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span>
                    {active + 1} / {GLOBE_CLIENTS.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={next}
                    className="p-1.5 rounded-full hover:bg-[#C81E1E]/10 text-[#161615] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <p className="text-base sm:text-lg text-[#161615] leading-relaxed">
                    “{current.quote}”
                  </p>

                  <div className="pt-4 border-t border-[#161615]/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        style={{ borderColor: "#C81E1E" }}
                        className="w-11 h-11 rounded-full bg-white border-2 overflow-hidden shrink-0"
                      >
                        <img
                          src={current.avatar}
                          alt={current.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#161615]">
                          {current.name}
                        </div>
                        <div className="text-xs text-[#5C5B57]">{current.role}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs text-[#5C5B57]">
                      <div className="text-[#161615] font-medium">{current.location}</div>
                      <div className="text-[#C81E1E]">{current.country}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
