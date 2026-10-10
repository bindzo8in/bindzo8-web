"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function VideoCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgMediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });

      // Background media scale in
      tl.fromTo(
        bgMediaRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 0.3, duration: 1.5, ease: "power2.out" }
      );

      // Masked text reveal for headline
      const lines = headlineRef.current?.querySelectorAll(".line-content");
      if (lines) {
        tl.fromTo(
          lines,
          { y: 100 },
          { y: 0, duration: 1, stagger: 0.15, ease: "power4.out" },
          "-=1"
        );
      }

      // Copy reveal
      tl.fromTo(
        copyRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      );

      // CTA reveal
      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative py-40 bg-black text-white overflow-hidden border-t border-white/5">
      {/* Background Media & Cinematic styling */}
      <div ref={bgMediaRef} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop"
          alt="Studio Background"
          className="w-full h-full object-cover grayscale mix-blend-luminosity"
        />

        {/* Ambient glowing orbs */}
        <div className="absolute -right-20 -bottom-40 w-96 h-96 bg-[#E7325C] opacity-20 blur-[140px] rounded-full pointer-events-none z-10" />
        <div className="absolute -left-20 -top-40 w-96 h-96 bg-[#EF8030] opacity-15 blur-[140px] rounded-full pointer-events-none z-10" />
        
        {/* Abstract timeline elements in background */}
        <div className="absolute bottom-1/4 left-0 w-full h-[1px] bg-white/10 z-20 overflow-hidden">
           <div className="w-full h-full bg-[#E7325C]/70 shadow-[0_0_10px_rgba(231,50,92,0.8)] -translate-x-full animate-[slideRight_3s_ease-in-out_infinite]" />
        </div>
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-white/10 z-20 overflow-hidden">
           <div className="w-1/2 h-full bg-[#EF8030]/60 shadow-[0_0_10px_rgba(239,128,48,0.6)] -translate-x-full animate-[slideRight_4s_ease-in-out_infinite_delay-1s]" />
        </div>
      </div>

      <div className="relative z-30 max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        <h2 ref={headlineRef} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase mb-8 leading-[0.9]">
          <div className="overflow-hidden pb-2">
            <span className="block line-content">Have a story to tell?</span>
          </div>
          <div className="overflow-hidden pb-2">
            <span className="block line-content text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              Let's make it unmissable.
            </span>
          </div>
        </h2>

        <p ref={copyRef} className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl mb-12">
          Bring us your idea, footage, or campaign brief. Let's turn it into a video worth watching.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6">
          <Link
            href="/contact"
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all shadow-[0_0_30px_rgba(231,50,92,0.25)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#E7325C] to-[#EF8030] translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0" />
            <span className="relative flex items-center gap-2 group-hover:text-white transition-colors duration-300">
              Start Your Video Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 bg-transparent border border-white/30 text-white font-semibold rounded-full hover:text-[#E7325C] hover:border-[#E7325C]/50 transition-colors"
          >
            Talk To Our Team
          </Link>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}} />
    </section>
  );
}
