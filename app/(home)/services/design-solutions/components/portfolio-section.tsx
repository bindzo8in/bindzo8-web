"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles, Layers, Box, Smartphone, ExternalLink } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Project {
  id: string;
  title: string;
  client: string;
  category: "Branding" | "Packaging" | "Social Media" | "Digital Design";
  description: string;
  impactMetric: string;
  tags: string[];
  gradient: string;
  badge: string;
}

const projects: Project[] = [
  {
    id: "lumina-health",
    title: "Lumina Integrative Health",
    client: "Healthcare & Biotech",
    category: "Branding",
    description: "Complete visual identity re-architecture, vector monogram design, clinical guidelines, and corporate stationery.",
    impactMetric: "+140% Brand Recognition",
    tags: ["Brand Identity", "Design System", "Stationery"],
    gradient: "from-[#E7325C]/25 to-[#EF8030]/15",
    badge: "IDENTITY SYSTEM",
  },
  {
    id: "zenith-beverage",
    title: "Zenith Botanical Sparkling Elixirs",
    client: "Consumer Goods & Retail",
    category: "Packaging",
    description: "3D packaging design, sustainable aluminium can dielines, spot-varnish print specifications, and e-commerce launch assets.",
    impactMetric: "3.2x Shelf Pickup Rate",
    tags: ["Packaging", "Dielines", "3D Renders"],
    gradient: "from-[#EF8030]/25 to-[#FF8C00]/15",
    badge: "RETAIL PACKAGING",
  },
  {
    id: "nexus-cloud",
    title: "Nexus Infrastructure SaaS",
    client: "Enterprise Technology",
    category: "Digital Design",
    description: "Marketing landing page UI/UX, product feature illustrations, interactive design tokens, and Figma component libraries.",
    impactMetric: "48% Boost in Demo Signups",
    tags: ["UI/UX Design", "Figma Tokens", "Web Surfaces"],
    gradient: "from-[#38BDF8]/25 to-[#6366F1]/15",
    badge: "DIGITAL UI/UX",
  },
  {
    id: "velox-kinetic",
    title: "Velox Performance Eyewear",
    client: "Athletic & Performance",
    category: "Social Media",
    description: "Omnichannel social campaign architecture, 15-part modular Instagram carousel systems, and Meta ad visual bundles.",
    impactMetric: "4.1x ROAS on Meta Ads",
    tags: ["Social Feed", "Performance Ads", "Motion Stills"],
    gradient: "from-[#EC4899]/25 to-[#E7325C]/15",
    badge: "CAMPAIGN CREATIVE",
  },
  {
    id: "solis-resort",
    title: "Solis Archipelago Luxury Villas",
    client: "Hospitality & Real Estate",
    category: "Branding",
    description: "Luxury foil-stamped property brochures, guest arrival stationery, architectural signage, and custom brand typography.",
    impactMetric: "100% Units Reserved in Launch Week",
    tags: ["Luxury Print", "Signage", "Brochures"],
    gradient: "from-[#A855F7]/25 to-[#E7325C]/15",
    badge: "EDITORIAL PRINT",
  },
  {
    id: "terra-skin",
    title: "Terra Botanical Cosmetics",
    client: "Beauty & Personal Care",
    category: "Packaging",
    description: "Glass dropper bottle labels, outer sustainable carton dielines, embossing guides, and Amazon storefront creative assets.",
    impactMetric: "Featured in Top Retail Aisles",
    tags: ["Label Design", "Print Ready", "Retail Display"],
    gradient: "from-[#10B981]/25 to-[#0284C7]/15",
    badge: "PRODUCT PACKAGING",
  },
];

const categories = ["All", "Branding", "Packaging", "Social Media", "Digital Design"] as const;

export const PortfolioSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".portfolio-header",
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

    gsap.fromTo(
      ".portfolio-card",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".portfolio-grid",
          start: "top 80%",
        },
      }
    );
  }, { scope: containerRef });

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      ref={containerRef}
      id="portfolio"
      className="relative w-full py-24 md:py-32 bg-[#05050a] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[#E7325C]/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="portfolio-header text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            FEATURED PORTFOLIO
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            GOOD DESIGN SPEAKS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              BEFORE YOU DO.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            A curated gallery of recent design engagements across brand identity, retail packaging, performance marketing, and digital interfaces.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12 sm:mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-[#E7325C] to-[#EF8030] text-white shadow-[0_0_20px_rgba(231,50,92,0.4)] scale-105"
                  : "bg-white/[0.03] text-white/60 hover:text-white hover:bg-white/[0.08] border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="portfolio-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="portfolio-card group rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/25 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              <div>
                {/* Visual Canvas Panel */}
                <div className={`relative w-full aspect-[16/10] bg-gradient-to-br ${project.gradient} border-b border-white/10 p-6 flex flex-col justify-between overflow-hidden`}>
                  
                  {/* Subtle Grid overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                  {/* Top Bar with Category & Tag */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-md bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold tracking-widest text-white/80">
                      {project.badge}
                    </span>
                    <span className="text-xs font-mono font-semibold text-white/50">
                      {project.client}
                    </span>
                  </div>

                  {/* Center Emblem Visual */}
                  <div className="relative z-10 text-center py-4 group-hover:scale-105 transition-transform duration-500">
                    <div className="w-14 h-14 mx-auto rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-2 shadow-lg">
                      <Sparkles className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-xs font-mono text-white/70 tracking-wider">
                      {project.category.toUpperCase()}
                    </span>
                  </div>

                  {/* Bottom Metric Tag */}
                  <div className="relative z-10 flex items-center justify-between pt-2 text-xs font-semibold text-white/90">
                    <span className="text-[#EF8030]">{project.impactMetric}</span>
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#E7325C] transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-white/65 text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-medium text-white/70 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between">
                <a
                  href="#enquiry"
                  className="text-xs font-bold text-[#E7325C] group-hover:text-[#EF8030] tracking-wider uppercase flex items-center gap-1.5 transition-colors"
                >
                  <span>Commission Similar Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
