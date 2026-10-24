"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ArrowRight, Monitor, Smartphone, Package, Layers } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TouchpointVisual {
  src: string;
  alt: string;
}

interface TouchpointItem {
  id: string;
  category: string;
  headline: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  bulletPoints: string[];
  specs: { label: string; value: string }[];
  visualTag: string;
  visuals: TouchpointVisual[];
  mockupBg: string;
  accentColor: string;
}

const touchpoints: TouchpointItem[] = [
  {
    id: "identity",
    category: "Brand & Stationery",
    headline: "Distinctive Visual Foundation",
    summary: "From business cards and embossed letterheads to email signatures, we engineer every touchpoint to convey immediate legitimacy and premium value.",
    icon: Layers,
    bulletPoints: [
      "Vector lockups built for crisp rendering on micro-screens and giant billboards",
      "Exact CMYK, Pantone, and Hex color formulations preventing print variance",
      "Executive business stationery and corporate document systems",
    ],
    specs: [
      { label: "Deliverables", value: "Business Cards, Letterhead, Envelopes" },
      { label: "Color Standards", value: "Pantone Matching System + CMYK" },
      { label: "Formats", value: "AI, EPS, PDF, Print Dielines" },
    ],
    visualTag: "Corporate Stationery Set",
    visuals: [
      {
        src: "/images/design-solutions/touchpoints/brand-stationery.webp",
        alt: "Brand and stationery design project",
      },
    ],
    mockupBg: "from-[#0F172A] to-[#1E293B]",
    accentColor: "#E7325C",
  },
  {
    id: "packaging",
    category: "Packaging & Retail",
    headline: "Shelf-Stopping Physical Impact",
    summary: "Packaging is your silent salesperson on crowded retail shelves. We design 3D packaging with clear visual hierarchy, tactile finish callouts, and regulatory precision.",
    icon: Package,
    bulletPoints: [
      "Precision dielines tailored to vendor manufacturing equipment",
      "High-contrast front-of-pack hierarchy designed to win the 3-second shelf test",
      "Barcode, nutrition facts, and legal compliance formatting",
    ],
    specs: [
      { label: "Applications", value: "Boxes, Pouches, Bottles, Tins" },
      { label: "Finishes", value: "Foil Stamping, Spot UV, Emboss Guides" },
      { label: "Pre-press", value: "300 DPI Pre-Flight Verified" },
    ],
    visualTag: "Retail Packaging Architecture",
    visuals: [
      {
        src: "/images/design-solutions/touchpoints/packaging-retail.webp",
        alt: "Retail packaging design project",
      },
    ],
    mockupBg: "from-[#1A1A24] to-[#111116]",
    accentColor: "#EF8030",
  },
  {
    id: "social",
    category: "Social & Performance",
    headline: "Always-On Digital Feed Systems",
    summary: "Stop thumb-scrolling with disciplined visual themes, carousel storytelling frameworks, and high-CTR marketing banners that convert visitors into active leads.",
    icon: Smartphone,
    bulletPoints: [
      "Modular Figma templates so your in-house team maintains consistency",
      "Carousel storyboards engineered to increase retention and saves",
      "Multi-ratio exports optimized for Instagram, LinkedIn, and Meta Ads",
    ],
    specs: [
      { label: "Ratios", value: "1:1, 4:5, 9:16 Story Frames" },
      { label: "Turnaround", value: "Structured Content Sprints" },
      { label: "Assets", value: "Figma Kits, Canva Masters, MP4" },
    ],
    visualTag: "Omnichannel Social Grid",
    visuals: [
      {
        src: "/images/design-solutions/touchpoints/social-performance.jpeg",
        alt: "Social media campaign design for Doctor Mattresses",
      },
    ],
    mockupBg: "from-[#181824] to-[#0A0A10]",
    accentColor: "#38BDF8",
  },
  {
    id: "digital",
    category: "UI & Digital Surfaces",
    headline: "Interactive Brand Experiences",
    summary: "Your website and apps are the digital home of your business. We craft modern UI layouts with micro-interactions, clean typography grids, and conversion-focused layouts.",
    icon: Monitor,
    bulletPoints: [
      "Figma design tokens aligned with Tailwind CSS frameworks",
      "Responsive artboards for mobile, tablet, and ultra-wide viewports",
      "Design systems with interactive states, hover effects, and forms",
    ],
    specs: [
      { label: "Resolution", value: "Figma Vector Components" },
      { label: "Prototyping", value: "Clickable User Journeys" },
      { label: "Handoff", value: "Developer-Ready Specs" },
    ],
    visualTag: "Web & SaaS Interface Surfaces",
    visuals: [
      {
        src: "/images/design-solutions/touchpoints/yassh-desktop.webp",
        alt: "Yassh website shown on a desktop screen",
      },
      {
        src: "/images/design-solutions/touchpoints/yassh-tablet.jpg",
        alt: "Yassh website shown on a tablet screen",
      },
      {
        src: "/images/design-solutions/touchpoints/yassh-mobile.webp",
        alt: "Yassh website shown on a mobile screen",
      },
    ],
    mockupBg: "from-[#161226] to-[#0D0B18]",
    accentColor: "#A855F7",
  },
];

export const TouchpointsSection = () => {
  const [activeTab, setActiveTab] = useState<string>("identity");
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".touch-header",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 md:py-32 bg-[#0a0a0f] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-[#E7325C]/8 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="touch-header text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            TOUCHPOINT ARCHITECTURE
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            FROM THE FIRST IMPRESSION <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              TO EVERY DETAIL.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            A brand is not just a logo—it is the unified experience of every single touchpoint your customer encounters across physical and digital channels.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="hidden items-center justify-center gap-3 mb-12 md:flex md:flex-wrap md:mb-16">
          {touchpoints.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-[#E7325C] to-[#EF8030] text-white shadow-[0_0_25px_rgba(231,50,92,0.4)] scale-105"
                    : "bg-white/[0.03] text-white/60 hover:text-white hover:bg-white/[0.08] border border-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Feature Panels */}
        <div className="space-y-8 md:space-y-0">
          {touchpoints.map((item) => (
            <div
              key={item.id}
              className={`${item.id === activeTab ? "md:grid" : "md:hidden"} grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl bg-white/[0.02] border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden`}
            >
          
          {/* Left Column: Details & Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#E7325C] uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E7325C]" />
                {item.visualTag}
              </div>

              <h3 className="text-2xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                {item.headline}
              </h3>

              <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 font-light">
                {item.summary}
              </p>

              <div className="space-y-3.5 mb-8">
                {item.bulletPoints.map((bp, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E7325C] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-white/85 leading-snug">{bp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {item.specs.map((spec, sIdx) => (
                <div key={sIdx} className="flex flex-col">
                  <span className="text-xs text-white/40 uppercase tracking-wider mb-1">{spec.label}</span>
                  <span className="text-xs sm:text-sm font-semibold text-white/90">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Real project visuals */}
          <div className={`lg:col-span-6 rounded-2xl bg-gradient-to-br ${item.mockupBg} border border-white/10 p-5 sm:p-8 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[440px] overflow-hidden`}>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(231,50,92,0.15),transparent_70%)]" />

            <div className="relative z-10 flex w-full max-w-xl flex-col items-center gap-5">
              {item.visuals.length === 1 ? (
                <div className="relative h-[300px] w-full sm:h-[360px]">
                  <Image
                    src={item.visuals[0].src}
                    alt={item.visuals[0].alt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 45vw"
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              ) : (
                <>
                  <div className="relative h-[190px] w-full overflow-hidden rounded-xl border border-white/15 bg-black/30 shadow-2xl sm:h-[230px]">
                    <Image
                      src={item.visuals[0].src}
                      alt={item.visuals[0].alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="grid w-full grid-cols-[1.2fr_0.8fr] items-end gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-black/30 shadow-xl">
                      <Image
                        src={item.visuals[1].src}
                        alt={item.visuals[1].alt}
                        fill
                        sizes="(max-width: 1024px) 55vw, 28vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="relative mx-auto aspect-[9/16] max-h-[190px] w-full overflow-hidden rounded-xl border border-white/15 bg-black/30 shadow-xl">
                      <Image
                        src={item.visuals[2].src}
                        alt={item.visuals[2].alt}
                        fill
                        sizes="(max-width: 1024px) 35vw, 18vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </>
              )}

              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-white/20"
              >
                <span>Request {item.category} Scope</span>
                <ArrowRight className="h-4 w-4 text-[#E7325C]" />
              </a>
            </div>
          </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
