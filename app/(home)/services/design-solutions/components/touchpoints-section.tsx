"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ArrowRight, Eye, Monitor, Smartphone, Package, FileText, Layers } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TouchpointItem {
  id: string;
  category: string;
  headline: string;
  summary: string;
  icon: any;
  bulletPoints: string[];
  specs: { label: string; value: string }[];
  visualTag: string;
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

  const current = touchpoints.find((t) => t.id === activeTab) || touchpoints[0];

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
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 sm:mb-16">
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

        {/* Interactive Feature Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl bg-white/[0.02] border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          
          {/* Left Column: Details & Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#E7325C] uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E7325C]" />
                {current.visualTag}
              </div>

              <h3 className="text-2xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                {current.headline}
              </h3>

              <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 font-light">
                {current.summary}
              </p>

              <div className="space-y-3.5 mb-8">
                {current.bulletPoints.map((bp, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E7325C] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-white/85 leading-snug">{bp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {current.specs.map((spec, sIdx) => (
                <div key={sIdx} className="flex flex-col">
                  <span className="text-xs text-white/40 uppercase tracking-wider mb-1">{spec.label}</span>
                  <span className="text-xs sm:text-sm font-semibold text-white/90">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Canvas Showcase */}
          <div className={`lg:col-span-6 rounded-2xl bg-gradient-to-br ${current.mockupBg} border border-white/10 p-8 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[440px] overflow-hidden`}>
            
            {/* Ambient Graphic Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(231,50,92,0.15),transparent_70%)]" />

            {/* Stylized Touchpoint Mockup Display */}
            <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
              
              {/* Graphic container card */}
              <div className="w-full bg-[#05050a]/80 backdrop-blur-xl border border-white/15 rounded-2xl p-6 shadow-2xl relative mb-6">
                
                {/* Simulated interface header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-mono text-white/40 tracking-wider">
                    {current.id.toUpperCase()}_SPEC_FINAL.AI
                  </span>
                </div>

                {/* Content visual layers */}
                <div className="space-y-3 text-left">
                  <div className="h-6 w-3/4 rounded bg-gradient-to-r from-[#E7325C]/40 to-transparent" />
                  <div className="h-3 w-full rounded bg-white/10" />
                  <div className="h-3 w-5/6 rounded bg-white/10" />
                  
                  <div className="grid grid-cols-3 gap-2 pt-3">
                    <div className="h-16 rounded-lg bg-white/5 border border-white/10 flex flex-col items-center justify-center">
                      <span className="text-[10px] text-white/40 font-mono">PRIMARY</span>
                      <div className="w-5 h-5 rounded-full bg-[#E7325C] mt-1 shadow-sm" />
                    </div>
                    <div className="h-16 rounded-lg bg-white/5 border border-white/10 flex flex-col items-center justify-center">
                      <span className="text-[10px] text-white/40 font-mono">SECONDARY</span>
                      <div className="w-5 h-5 rounded-full bg-[#EF8030] mt-1 shadow-sm" />
                    </div>
                    <div className="h-16 rounded-lg bg-white/5 border border-white/10 flex flex-col items-center justify-center">
                      <span className="text-[10px] text-white/40 font-mono">ACCENT</span>
                      <div className="w-5 h-5 rounded-full bg-white mt-1 shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action trigger */}
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-bold text-white transition-all duration-300"
              >
                <span>Request {current.category} Scope</span>
                <ArrowRight className="w-4 h-4 text-[#E7325C]" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
