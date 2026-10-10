"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles, Layers, Box, Monitor, CheckCircle, ExternalLink } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ShowcaseItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  deliverables: string[];
  clientSector: string;
  gradient: string;
}

const showcaseData: ShowcaseItem[] = [
  {
    id: "identity",
    category: "Identity Systems",
    title: "Aura Botanicals Luxury Brand Identity",
    subtitle: "Organic Wellness & High-End Skincare",
    description: "Engineered a timeless visual identity rooted in minimal serif typography, earth-tone luxury palettes, and a mathematical floral monogram that scales seamlessly from perfume caps to digital storefronts.",
    tools: ["Adobe Illustrator", "Photoshop", "Figma"],
    deliverables: ["Vector Logotype Kit", "Typography Rules", "Color Palette Guide", "Stationery Mockups"],
    clientSector: "Organic Wellness / Luxury FMCG",
    gradient: "from-[#FF5376]/20 via-[#E7325C]/10 to-transparent",
  },
  {
    id: "packaging",
    category: "Packaging & Labels",
    title: "Origin Cold Brew Craft Coffee Cans",
    subtitle: "Artisanal Single-Origin Beverage Series",
    description: "Designed a 3-flavor canned beverage line utilizing metallic foil finish accents, vibrant matte gradient backgrounds, and bold brutalist typography engineered to leap off supermarket shelves.",
    tools: ["Adobe Illustrator", "Lightroom", "3D Dimension"],
    deliverables: ["Rotary Print Dielines", "FDA / FSSAI Regulatory Specs", "Foil Stamping Layers", "3D E-Commerce Renders"],
    clientSector: "Craft Beverage & Retail",
    gradient: "from-[#EF8030]/20 via-[#E7325C]/10 to-transparent",
  },
  {
    id: "digital",
    category: "Digital & Social Creatives",
    title: "Apex FinTech Omnichannel Ad Campaign",
    subtitle: "High-Growth B2B SaaS Product Launch",
    description: "Structured a high-converting performance marketing ad suite and 12-part educational Instagram carousel series that achieved a 3.4x improvement in cost-per-acquisition over previous agency assets.",
    tools: ["Figma", "Photoshop", "After Effects"],
    deliverables: ["Meta / Google Display Sets", "10-Slide Carousel Kits", "Motion Story Reels", "Modular Template System"],
    clientSector: "Fintech & Enterprise Software",
    gradient: "from-[#38BDF8]/20 via-[#6366F1]/10 to-transparent",
  },
  {
    id: "collateral",
    category: "Marketing Collateral",
    title: "Solstice Architecture Corporate Profile",
    subtitle: "Luxury Real Estate & Architectural Portfolio",
    description: "Curated a 36-page hardcover corporate monograph and interactive digital client pitch deck, combining stark architectural photography with swiss grid layouts and blind-debossed cover specifications.",
    tools: ["Adobe InDesign", "Photoshop", "Lightroom"],
    deliverables: ["36-Page Print Catalogue", "Interactive Client PDF", "Sales One-Sheets", "Pre-Press CMYK Proofs"],
    clientSector: "Commercial Real Estate",
    gradient: "from-[#A855F7]/20 via-[#E7325C]/10 to-transparent",
  },
];

export const ShowcaseSection = () => {
  const [selectedId, setSelectedId] = useState<string>("identity");
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".showcase-header",
      { y: 35, opacity: 0 },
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

  const active = showcaseData.find((item) => item.id === selectedId) || showcaseData[0];

  return (
    <section
      ref={containerRef}
      id="showcase"
      className="relative w-full py-24 md:py-32 bg-[#05050a] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-[#E7325C]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="showcase-header text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            INTERACTIVE SHOWCASE
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            SEE HOW EVERY ELEMENT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              COMES TOGETHER.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            Explore how we synthesize typography, color science, and tactile packaging into unified creative solutions for competitive brands.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          {showcaseData.map((item) => {
            const isCurrent = item.id === selectedId;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`px-6 py-3.5 rounded-full text-sm font-bold transition-all duration-300 relative ${
                  isCurrent
                    ? "bg-gradient-to-r from-[#E7325C] to-[#EF8030] text-white shadow-[0_0_25px_rgba(231,50,92,0.4)] scale-105"
                    : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08] border border-white/5"
                }`}
              >
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Showcase Stage */}
        <div className="rounded-3xl bg-white/[0.02] border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden transition-all duration-500">
          
          {/* Subtle Dynamic Ambient Aura */}
          <div className={`absolute inset-0 bg-gradient-to-br ${active.gradient} pointer-events-none transition-all duration-700`} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Column: Case Information */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-md bg-[#E7325C]/15 border border-[#E7325C]/30 text-xs font-mono font-bold text-[#E7325C] uppercase tracking-wider">
                    {active.clientSector}
                  </span>
                  <span className="text-xs font-mono text-white/40">CASE STUDY PREVIEW</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-bold text-white mb-2 leading-tight">
                  {active.title}
                </h3>
                
                <h4 className="text-base sm:text-lg text-[#EF8030] font-semibold mb-6">
                  {active.subtitle}
                </h4>

                <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 font-light">
                  {active.description}
                </p>

                {/* Software Tools Utilized */}
                <div className="mb-8">
                  <span className="text-xs text-white/40 font-mono uppercase tracking-wider block mb-3">
                    SOFTWARE & SUITE USED
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {active.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Scope & Deliverables */}
                <div className="border-t border-white/10 pt-6 mb-8">
                  <span className="text-xs text-white/40 font-mono uppercase tracking-wider block mb-3">
                    CORE DELIVERABLES SHIPPED
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {active.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs sm:text-sm text-white/85">
                        <CheckCircle className="w-4 h-4 text-[#E7325C] shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div>
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#E7325C] to-[#EF8030] shadow-[0_0_20px_rgba(231,50,92,0.3)] hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>Commission Similar Project</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Visual Stage with Layered Cards */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[460px] p-6 sm:p-10 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
              
              {/* Decorative Studio Framing */}
              <div className="w-full relative aspect-[4/3] rounded-xl bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-white/15 p-8 flex flex-col justify-between shadow-2xl overflow-hidden group">
                
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
                
                {/* Top Corner Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-[#E7325C]/20 border border-[#E7325C]/40 flex items-center justify-center text-[#E7325C] font-mono font-bold text-xs">
                    01
                  </div>
                  <span className="text-xs font-mono text-white/40 tracking-wider">
                    PRODUCTION READY
                  </span>
                </div>

                {/* Center Creative Emblem */}
                <div className="relative z-10 text-center py-6">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-[#E7325C] to-[#EF8030] flex items-center justify-center shadow-[0_0_40px_rgba(231,50,92,0.5)] mb-4 group-hover:scale-110 transition-transform duration-500">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-xl font-bold text-white tracking-tight">
                    {active.category}
                  </div>
                  <div className="text-xs text-white/60 font-mono mt-1">
                    300 DPI · VECTOR MASTER · ALL FORMATS
                  </div>
                </div>

                {/* Bottom Spec Footer */}
                <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-white/50">
                  <span>SCALE: VECTOR (INFINITE)</span>
                  <span className="text-[#E7325C]">CONFIDENTIAL DESIGN HUB</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
