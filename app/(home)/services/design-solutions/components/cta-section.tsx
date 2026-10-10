"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles, MessageSquare, PhoneCall, Mail } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const CTASection = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".cta-content",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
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
      className="relative w-full py-28 md:py-36 bg-[#05050a] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#E7325C]/20 via-[#EF8030]/15 to-transparent blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#05050a_90%)]" />
      </div>

      {/* Floating Ambient Mini Tools in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[15%] left-[8%] w-16 aspect-square filter blur-[1px]">
          <Image src="/images/design-solutions/photoshop.webp" alt="Photoshop" fill sizes="64px" className="object-contain" />
        </div>
        <div className="absolute bottom-[20%] right-[10%] w-18 aspect-square filter blur-[1px]">
          <Image src="/images/design-solutions/illustrator.webp" alt="Illustrator" fill sizes="72px" className="object-contain" />
        </div>
        <div className="absolute top-[25%] right-[12%] w-14 aspect-square filter blur-[2px]">
          <Image src="/images/design-solutions/after-effects.webp" alt="After Effects" fill sizes="56px" className="object-contain" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full font-kumbh text-center relative z-10 cta-content">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E7325C]/15 border border-[#E7325C]/30 text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E7325C] uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>LET'S CREATE SOMETHING REMARKABLE</span>
        </div>

        {/* Display Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
          YOUR NEXT BIG IDEA <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] via-[#FF5376] to-[#EF8030] drop-shadow-[0_0_35px_rgba(231,50,92,0.35)]">
            DESERVES GREAT DESIGN.
          </span>
        </h2>

        {/* Supporting Copy */}
        <p className="text-white/70 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto mb-12 font-light">
          Let's turn your requirements into a thoughtful visual experience built around your business. From early concept to production-ready deliverables.
        </p>

        {/* Dual CTA Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14">
          <a
            href="#enquiry"
            className="group relative inline-flex items-center justify-center px-10 py-4.5 rounded-xl font-bold text-base text-white bg-gradient-to-r from-[#E7325C] to-[#EF8030] shadow-[0_0_35px_rgba(231,50,92,0.45)] hover:shadow-[0_0_50px_rgba(231,50,92,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden w-full sm:w-auto"
          >
            <span className="relative flex items-center gap-2">
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <a
            href="#portfolio"
            className="inline-flex items-center justify-center px-9 py-4.5 rounded-xl font-semibold text-white/90 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 w-full sm:w-auto"
          >
            Explore Our Work
          </a>
        </div>

        {/* Quick Contact Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-xs sm:text-sm text-white/60">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#E7325C]" />
            <span>bindzo8in@gmail.com</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:block" />
          <div className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#EF8030]" />
            <span>Direct Studio Inquiries</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:block" />
          <div className="flex items-center gap-2 text-white/80">
            <Sparkles className="w-4 h-4 text-[#E7325C]" />
            <span>Fast Turnaround · Vector Master Rights</span>
          </div>
        </div>

      </div>
    </section>
  );
};
