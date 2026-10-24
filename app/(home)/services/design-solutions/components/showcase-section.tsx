"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ShowcaseVisual {
  src: string;
  alt: string;
}

interface ShowcaseItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  projectElements: string[];
  deliverables: string[];
  clientSector: string;
  gradient: string;
  visuals: ShowcaseVisual[];
}

const showcaseData: ShowcaseItem[] = [
  {
    id: "identity",
    category: "Identity Systems",
    title: "Aero Ocean X Brand Identity",
    subtitle: "Enterprise identity and visual applications",
    description: "A cohesive identity for Aero Ocean X Enterprises, shown across logo variations, a construction grid, color treatments, typography, and branded applications.",
    projectElements: ["Primary and alternate logo lockups", "Logo construction grid", "Color and typography guidance", "Branded cap and print applications"],
    deliverables: ["Primary and alternate logo versions", "Logo construction artwork", "Color and typography system", "Branded cap and print applications"],
    clientSector: "Aero Ocean X / Enterprise Branding",
    gradient: "from-[#FF5376]/20 via-[#E7325C]/10 to-transparent",
    visuals: [
      {
        src: "/images/design-solutions/showcase/aero-ocean-x-identity.webp",
        alt: "Aero Ocean X brand identity and logo applications",
      },
    ],
  },
  {
    id: "packaging",
    category: "Packaging & Labels",
    title: "PAKVA Black Pepper Powder Packaging",
    subtitle: "Front-and-back retail pouch design",
    description: "A premium pouch concept for PAKVA Iron Pound Black Pepper Powder. The front panel highlights the product, while the reverse organizes nutrition facts, ingredients, storage guidance, and barcode details.",
    projectElements: ["Front-of-pack product hierarchy", "Reverse-panel information layout", "Nutrition and ingredients panel", "Barcode and pack details"],
    deliverables: ["Front and back pouch artwork", "Product name and variant hierarchy", "Nutrition, ingredients, and storage layout", "Barcode and net-weight placement"],
    clientSector: "PAKVA Foods / Black Pepper",
    gradient: "from-[#EF8030]/20 via-[#E7325C]/10 to-transparent",
    visuals: [
      {
        src: "/images/design-solutions/showcase/packaging-labels.webp",
        alt: "PAKVA Iron Pound Black Pepper Powder pouch packaging, front and back",
      },
    ],
  },
  {
    id: "digital",
    category: "Digital & Social Creatives",
    title: "Doctor Mattresses Buy 1 Get 1 Campaign",
    subtitle: "Promotional creative for mattress retail",
    description: "A bold retail promotion built around the Buy 1 Get 1 offer, pairing mattress product imagery with clear offer messaging and Doctor Mattresses branding.",
    projectElements: ["Offer-led campaign artwork", "Mattress product imagery", "Brand and website details", "Promotional message hierarchy"],
    deliverables: ["Buy 1 Get 1 promotional creative", "Product-focused campaign layout", "Retail offer messaging", "Branded digital ad artwork"],
    clientSector: "Doctor Mattresses / Promotional Creative",
    gradient: "from-[#38BDF8]/20 via-[#6366F1]/10 to-transparent",
    visuals: [
      {
        src: "/images/design-solutions/showcase/digital-social-campaign.jpeg",
        alt: "Doctor Mattresses Buy 1 Get 1 promotional campaign creative",
      },
    ],
  },
  {
    id: "collateral",
    category: "Marketing Collateral",
    title: "SPH Parvathy Healthcare Tri-Fold Brochure",
    subtitle: "Patient-facing healthcare marketing collateral",
    description: "A tri-fold brochure layout for SPH Parvathy Healthcare, organizing service information, facility imagery, and care highlights into clear, easy-to-scan panels.",
    projectElements: ["Tri-fold panel structure", "Healthcare service information", "Facility and care imagery", "Contact and QR code placement"],
    deliverables: ["Tri-fold brochure layout", "Service and facility content panels", "Healthcare-focused visuals", "Contact and QR code panel"],
    clientSector: "SPH Parvathy Healthcare / Brochure",
    gradient: "from-[#A855F7]/20 via-[#E7325C]/10 to-transparent",
    visuals: [
      {
        src: "/images/design-solutions/showcase/marketing-collateral-trifold.webp",
        alt: "SPH Parvathy Healthcare tri-fold brochure with service information and facility imagery",
      },
    ],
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
            Explore selected brand identities, product packaging, campaign creatives, and print collateral created for different businesses.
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
            <div className={`flex flex-col justify-between ${active.visuals.length > 0 ? "lg:col-span-6" : "lg:col-span-12"}`}>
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

                {/* Project elements shown in the selected asset */}
                <div className="mb-8">
                  <span className="text-xs text-white/40 font-mono uppercase tracking-wider block mb-3">
                    PROJECT ELEMENTS
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {active.projectElements.map((element, elementIdx) => (
                      <span
                        key={elementIdx}
                        className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white/80"
                      >
                        {element}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Scope & Deliverables */}
                <div className="border-t border-white/10 pt-6 mb-8">
                  <span className="text-xs text-white/40 font-mono uppercase tracking-wider block mb-3">
                    PROJECT HIGHLIGHTS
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

            {active.visuals.length > 0 && (
              <div className="lg:col-span-6 relative flex items-center justify-center rounded-2xl bg-black/40 p-4 sm:p-6 border border-white/10 backdrop-blur-md">
                <div className={`grid w-full gap-4 ${active.visuals.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
                  {active.visuals.map((visual) => (
                    <div
                      key={visual.src}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
                    >
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        fill
                        sizes="(max-width: 1024px) 90vw, 45vw"
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
