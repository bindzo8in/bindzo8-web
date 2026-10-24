"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ShieldCheck, Zap, Award, Target, Sparkles, Layers } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const pillars = [
  {
    icon: Target,
    title: "Purpose-Driven Design",
    desc: "We never design merely for decoration. Every typographic choice, color palette, and packaging dieline is engineered to solve a commercial challenge, sharpen market positioning, and drive conversions.",
  },
  {
    icon: Layers,
    title: "Multi-Touchpoint Consistency",
    desc: "Your brand should speak with the same authority on an unboxing carton, an Instagram carousel, an executive business card, and an enterprise web interface.",
  },
  {
    icon: ShieldCheck,
    title: "Pre-Press & Production Precision",
    desc: "We eliminate costly manufacturing errors with verified 300 DPI pre-flight checks, exact CMYK/Pantone separations, and vector assets engineered for infinite scalability.",
  },
  {
    icon: Zap,
    title: "Transparent, Agile Sprints",
    desc: "Direct collaboration with senior art directors. No generic account managers, no hidden revision fees, and clear milestone timelines from kickoff to final file handoff.",
  },
];

export const WhyChooseSection = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".why-header",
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
      ".why-card",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-grid",
          start: "top 80%",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 md:py-32 bg-[#0a0a0f] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-10 w-[550px] h-[550px] bg-[#E7325C]/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="why-header text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            WHY CHOOSE BINDZO 8
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            CREATIVITY WITH A <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              CLEAR PURPOSE.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed font-light">
            We partner with ambitious founders and established enterprises to transform raw concepts into distinct, memorable, and commercially successful brands.
          </p>
        </div>

        {/* 2x2 Pillars Grid with Editorial Framing */}
        <div className="why-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="why-card relative p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                {/* Subtle Hover Accent Glow */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-[#E7325C]/15 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#E7325C]/10 border border-[#E7325C]/25 flex items-center justify-center text-[#E7325C] mb-8 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-[#E7325C] group-hover:to-[#EF8030] group-hover:text-white transition-all duration-300 shadow-lg">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-white/70 text-base sm:text-lg leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-[#E7325C] font-semibold tracking-wider uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Studio Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial Quote Banner */}
        <div className="mt-16 sm:mt-24 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-white/[0.03] to-white/[0.01] border border-white/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#E7325C]/10 via-transparent to-[#EF8030]/10 pointer-events-none" />
          
          <p className="text-xl sm:text-2xl md:text-3xl font-medium text-white/90 italic max-w-4xl mx-auto leading-relaxed mb-6 font-serif">
            “Design is not what it looks like and feels like. Design is how it works, how it speaks, and how it is remembered.”
          </p>
          <span className="text-xs sm:text-sm font-mono tracking-widest text-[#E7325C] uppercase font-bold">
            THE BINDZO 8 DESIGN PHILOSOPHY
          </span>
        </div>

      </div>
    </section>
  );
};
