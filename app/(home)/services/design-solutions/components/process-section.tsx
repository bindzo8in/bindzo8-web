"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Search, Lightbulb, Palette, Send, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: any;
  deliverables: string[];
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Briefing, Objectives & Audience Alignment",
    desc: "We begin with a thorough onboarding discovery sprint to unpack your business model, customer demographics, market positioning, and explicit project deliverables.",
    icon: Compass,
    deliverables: ["Project Creative Brief", "Stakeholder Alignment", "Scope & Deliverables Checklist"],
  },
  {
    number: "02",
    title: "Research",
    subtitle: "Category Audit & Competitive Benchmarking",
    desc: "We investigate competitors, identify visual clichés to avoid, explore international creative benchmarks, and curate comprehensive aesthetic moodboards.",
    icon: Search,
    deliverables: ["Visual Landscape Audit", "Competitor Matrix", "Curated Aesthetic Moodboards"],
  },
  {
    number: "03",
    title: "Concept",
    subtitle: "Exploratory Directions & Strategic Systems",
    desc: "Our senior designers craft 2 to 3 distinct visual directions. We present them in real-world mockups—on product packaging, billboards, and mobile interfaces—so you see their commercial impact.",
    icon: Lightbulb,
    deliverables: ["2-3 Distinct Design Routes", "Real-World Context Mockups", "Strategic Rationale Deck"],
  },
  {
    number: "04",
    title: "Design & Refine",
    subtitle: "Iterative Crafting, Kerning & Color Balancing",
    desc: "Once a concept is chosen, we iterate through collaborative feedback sprints, fine-tuning geometry, typography hierarchy, micro-details, and color separations.",
    icon: Palette,
    deliverables: ["Typography & Color System", "Asset Iterations & Polish", "Final Artwork Approval"],
  },
  {
    number: "05",
    title: "Deliver",
    subtitle: "Production Master Files & Pre-Press Handoff",
    desc: "We package all final production files: full vector EPS/SVG files, print-ready CMYK/Pantone dielines with bleed margins, web-optimized PNG/WebP exports, and comprehensive brand books.",
    icon: Send,
    deliverables: ["Full Vector Masters (AI, EPS, SVG)", "Pre-Press Print Dielines", "Brand Style Guide & Token Handoff"],
  },
];

export const ProcessSection = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    // Reveal header
    gsap.fromTo(
      ".process-header",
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

    // Stagger steps
    const stepCards = gsap.utils.toArray<HTMLElement>(".process-step-item");
    stepCards.forEach((card, idx) => {
      gsap.fromTo(
        card,
        { opacity: 0, x: idx % 2 === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
        }
      );
    });

    // Connecting line progression on scroll
    gsap.fromTo(
      ".process-vertical-line",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".process-steps-container",
          start: "top 60%",
          end: "bottom 60%",
          scrub: 1,
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative w-full py-24 md:py-32 bg-[#0a0a0f] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#E7325C]/8 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="process-header text-center mb-16 md:mb-24 max-w-3xl mx-auto">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            OUR DESIGN PROCESS
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            FROM THE FIRST IDEA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              TO THE FINAL FILE.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            A disciplined, 5-stage creative methodology engineered to eliminate guesswork, respect project timelines, and deliver flawless creative production.
          </p>
        </div>

        {/* Steps Timeline Container */}
        <div className="process-steps-container relative">
          
          {/* Vertical Connecting Line (Desktop center, mobile left) */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />
          <div className="process-vertical-line absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E7325C] via-[#EF8030] to-[#E7325C] -translate-x-1/2 origin-top" />

          <div className="flex flex-col gap-12 sm:gap-20">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.number}
                  className={`process-step-item relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Center Node Badge */}
                  <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 w-14 h-14 rounded-full bg-[#0a0a0f] border-2 border-[#E7325C] flex items-center justify-center z-20 text-[#E7325C] shadow-[0_0_20px_rgba(231,50,92,0.4)]">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Step Card Content */}
                  <div
                    className={`w-full md:w-1/2 pl-20 md:pl-0 ${
                      isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"
                    }`}
                  >
                    <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300">
                      
                      {/* Step Indicator */}
                      <div className={`flex items-center gap-2 mb-3 ${isEven ? "md:justify-end" : "justify-start"}`}>
                        <span className="text-xs font-mono font-bold tracking-widest text-[#E7325C] uppercase">
                          PHASE {step.number}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                        {step.title}
                      </h3>
                      
                      <h4 className="text-sm font-semibold text-[#EF8030] mb-4">
                        {step.subtitle}
                      </h4>

                      <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 font-light">
                        {step.desc}
                      </p>

                      {/* Deliverables Checklist */}
                      <div className={`space-y-2 pt-4 border-t border-white/10 flex flex-col ${isEven ? "md:items-end" : "items-start"}`}>
                        {step.deliverables.map((del, dIdx) => (
                          <div
                            key={dIdx}
                            className={`flex items-center gap-2 text-xs sm:text-sm text-white/80 ${
                              isEven ? "md:flex-row-reverse" : ""
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#E7325C] shrink-0" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
