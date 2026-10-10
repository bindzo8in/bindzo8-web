"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  Layers,
  Box,
  Share2,
  BookOpen,
  Target,
  Layout,
  Video,
  Printer,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ServiceCapability {
  id: string;
  number: string;
  title: string;
  desc: string;
  icon: any;
  accent: string;
  deliverables: string[];
  tag: string;
}

const capabilities: ServiceCapability[] = [
  {
    id: "logo-design",
    number: "01",
    title: "Logo & Brand Mark Design",
    desc: "Custom, memorable brand marks and vector logotypes engineered with mathematical balance, distinct symbolism, and multi-format versatility.",
    icon: Sparkles,
    accent: "from-[#FF5376] to-[#E7325C]",
    deliverables: ["Primary & Secondary Lockups", "Icon Mark & Favicons", "Full Vector Master Kits", "Trademark-Ready Geometry"],
    tag: "Core Identity",
  },
  {
    id: "brand-identity",
    number: "02",
    title: "Comprehensive Brand Systems",
    desc: "Holistic visual guidelines encompassing curated typographic pairings, systematic color palettes, graphic patterns, and brand voice rules.",
    icon: Layers,
    accent: "from-[#EF8030] to-[#FF8C00]",
    deliverables: ["Typography & Hierarchy Guide", "Color Tokens (RGB/CMYK/Pantone)", "Brand Book & Guidelines", "Asset Library in Figma"],
    tag: "Brand Architecture",
  },
  {
    id: "packaging-design",
    number: "03",
    title: "Packaging & Label Design",
    desc: "Shelf-stopping packaging solutions that command consumer attention, adhere to regulatory standards, and deliver tactile unboxing experiences.",
    icon: Box,
    accent: "from-[#38BDF8] to-[#0284C7]",
    deliverables: ["3D Box & Pouch Dielines", "Bottle & Jar Label Layouts", "Print Production Specs", "Photorealistic 3D Renders"],
    tag: "Retail & Shelf",
  },
  {
    id: "social-media",
    number: "04",
    title: "Social Media Creative Systems",
    desc: "High-engagement, scroll-stopping social visuals, carousel storyboards, and editorial grids designed to build community and authority.",
    icon: Share2,
    accent: "from-[#EC4899] to-[#E7325C]",
    deliverables: ["Modular Carousel Templates", "Feed Grid Art Direction", "Story & Reel Cover Frames", "Infographics & Data Graphics"],
    tag: "Digital Growth",
  },
  {
    id: "marketing-collateral",
    number: "05",
    title: "Brochures, Catalogues & Profiles",
    desc: "Editorial-grade marketing print and digital PDFs that convey corporate credibility, detail product lines, and drive B2B decision-making.",
    icon: BookOpen,
    accent: "from-[#A855F7] to-[#7E22CE]",
    deliverables: ["Multi-Page Company Profiles", "Product Catalogues & Menus", "Investor Pitch Decks", "Interactive PDF Portfolios"],
    tag: "Corporate Sales",
  },
  {
    id: "advertising-graphics",
    number: "06",
    title: "Advertising & Campaign Creatives",
    desc: "Performance-focused ad visuals engineered for high click-through rates across Meta, Google Display, LinkedIn, and billboard placements.",
    icon: Target,
    accent: "from-[#E7325C] to-[#EF8030]",
    deliverables: ["High-CTR Performance Ads", "Billboard & Outdoor Banners", "Google Display Ad Bundles", "A/B Testing Creative Sets"],
    tag: "Paid Performance",
  },
  {
    id: "ui-ux-design",
    number: "07",
    title: "UI/UX & Digital Product Design",
    desc: "Intuitive, aesthetic web interfaces, mobile app screens, and design systems crafted like polished digital surfaces in Figma.",
    icon: Layout,
    accent: "from-[#38BDF8] to-[#6366F1]",
    deliverables: ["Wireframes & User Flows", "High-Fidelity App/Web UI", "Component Tokens Library", "Interactive Clickable Prototypes"],
    tag: "Interface Design",
  },
  {
    id: "motion-graphics",
    number: "08",
    title: "Motion Graphics & 3D Visuals",
    desc: "Kinetic brand stings, 3D product visualizations, and micro-interactions that breathe life into static identities.",
    icon: Video,
    accent: "from-[#F59E0B] to-[#EF4444]",
    deliverables: ["Animated Logo Stings", "Product Feature 3D Loops", "Social Kinetic Typography", "Lottie Web Animations"],
    tag: "Dynamic Motion",
  },
  {
    id: "print-collateral",
    number: "09",
    title: "Print & Event Collateral",
    desc: "Exhibition stall designs, roll-up banners, branded stationery, and tactile merchandise ready for flawless physical manufacturing.",
    icon: Printer,
    accent: "from-[#10B981] to-[#059669]",
    deliverables: ["Stationery (Cards, Letterheads)", "Trade Show Booth Banners", "Merchandise & Apparel Graphics", "Die-Cut Marketing Inserts"],
    tag: "Physical Production",
  },
];

export const CapabilitiesSection = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    // Header reveal
    gsap.fromTo(
      ".cap-header",
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      }
    );

    // Cards staggered reveal
    gsap.fromTo(
      ".cap-card",
      { y: 45, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cap-grid",
          start: "top 80%",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="capabilities"
      className="relative w-full py-24 md:py-32 bg-[#05050a] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-0 w-[550px] h-[550px] bg-[#E7325C]/8 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[550px] h-[550px] bg-[#EF8030]/8 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="cap-header text-center mb-16 md:mb-24 max-w-3xl mx-auto">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            CREATIVE CAPABILITIES
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            ONE CREATIVE PARTNER. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              MULTIPLE POSSIBILITIES.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            From strategic brand architecture to tactile packaging and high-converting digital campaigns, we provide specialized design execution tailored to elevate your business.
          </p>
        </div>

        {/* 3x3 Capabilities Grid */}
        <div className="cap-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="cap-card group relative p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-500 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Hover Gradient Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.accent} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 pointer-events-none`} />

                <div>
                  {/* Top Bar with Number, Icon, and Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E7325C] group-hover:scale-110 group-hover:border-[#E7325C]/40 group-hover:bg-[#E7325C]/10 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold tracking-widest px-2.5 py-1 rounded-md bg-white/5 text-white/60 border border-white/5">
                        {item.tag}
                      </span>
                      <span className="text-xs font-mono font-bold text-white/30">
                        {item.number}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-white/65 text-sm sm:text-base leading-relaxed mb-6 font-light">
                    {item.desc}
                  </p>

                  {/* Deliverables Checklist */}
                  <ul className="space-y-2.5 mb-8 border-t border-white/5 pt-5">
                    {item.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#E7325C] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Card CTA Link */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <a
                    href="#enquiry"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E7325C] group-hover:text-[#EF8030] transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
