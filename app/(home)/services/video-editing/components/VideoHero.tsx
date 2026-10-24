"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Play, PlayCircle, Clock, Volume2, Maximize } from "lucide-react";
import Image from "next/image";

export default function VideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mediaContainerRef = useRef<HTMLDivElement>(null);
  const floatingFramesRef = useRef<HTMLDivElement[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // Background reveal
      tl.to(bgRef.current, {
        opacity: 1,
        duration: 2,
        ease: "power2.inOut",
      });

      // Heading masked reveal — split regular and gradient chars
      const allChars = headingRef.current?.querySelectorAll(".char") || [];
      const gradientChars = headingRef.current?.querySelectorAll(".gradient-line .char") || [];
      const regularChars = Array.from(allChars).filter(
        (el) => !el.closest(".gradient-line")
      );

      // Regular chars: animate both y and opacity
      tl.fromTo(
        regularChars,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.05,
          ease: "power4.out",
        },
        "-=1.5"
      );

      // Gradient chars: animate only y (opacity breaks bg-clip-text)
      tl.fromTo(
        gradientChars,
        { y: 100 },
        {
          y: 0,
          duration: 1,
          stagger: 0.05,
          ease: "power4.out",
        },
        "<"
      );

      // Main video preview scale & clip-path
      tl.fromTo(
        mediaContainerRef.current,
        {
          scale: 0.8,
          clipPath: "inset(20% 20% 20% 20% round 24px)",
          opacity: 0,
        },
        {
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          opacity: 1,
          duration: 1.5,
          ease: "power3.inOut",
        },
        "-=0.8"
      );

      // Floating frames stagger
      tl.fromTo(
        floatingFramesRef.current,
        { y: 40, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "back.out(1.2)",
        },
        "-=0.5"
      );

      // Timeline progressive reveal
      tl.fromTo(
        timelineRef.current,
        { width: "0%", opacity: 0 },
        { width: "100%", opacity: 1, duration: 1.5, ease: "power2.out" },
        "-=0.5"
      );

      // CTA upward movement
      tl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-black text-white overflow-hidden flex flex-col justify-center items-center py-24"
    >
      {/* Background elements */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0 pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] rounded-full bg-[#E7325C] blur-[150px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] rounded-full bg-[#EF8030] blur-[140px] opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-6 mx-auto flex flex-col items-center">
        {/* Eyebrow */}
        <span className="text-[#E7325C] font-semibold tracking-[0.2em] text-sm md:text-base mb-6 uppercase">
          Video Editing Studio
        </span>

        {/* Main Headline */}
        <h1
          ref={headingRef}
          className="w-full max-w-full text-[clamp(2rem,9.5vw,3rem)] sm:text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tighter leading-[0.9] text-center mb-8 uppercase"
        >
          <div className="overflow-hidden leading-tight whitespace-nowrap">
            <span className="inline-block char">Y</span>
            <span className="inline-block char">O</span>
            <span className="inline-block char">U</span>
            <span className="inline-block char">R</span>
            <span className="inline-block px-2"> </span>
            <span className="inline-block char">S</span>
            <span className="inline-block char">T</span>
            <span className="inline-block char">O</span>
            <span className="inline-block char">R</span>
            <span className="inline-block char">Y</span>
            <span className="inline-block char">.</span>
          </div>
          <div className="overflow-hidden leading-tight whitespace-nowrap gradient-line">
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">O</span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">U</span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">R</span>
            <span className="inline-block px-2"> </span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">E</span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">D</span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">I</span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">T</span>
            <span className="inline-block char text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">.</span>
          </div>
          <div className="overflow-hidden leading-tight whitespace-nowrap">
            <span className="inline-block char">P</span>
            <span className="inline-block char">U</span>
            <span className="inline-block char">R</span>
            <span className="inline-block char">E</span>
            <span className="inline-block px-2"> </span>
            <span className="inline-block char">I</span>
            <span className="inline-block char">M</span>
            <span className="inline-block char">P</span>
            <span className="inline-block char">A</span>
            <span className="inline-block char">C</span>
            <span className="inline-block char">T</span>
            <span className="inline-block char">.</span>
          </div>
        </h1>

        <p className="max-w-2xl text-center text-gray-400 text-lg md:text-xl mb-12 font-light">
          From raw footage to unforgettable stories, we turn your vision into
          videos that capture attention and move audiences.
        </p>

        {/* Media Composition */}
        <div className="relative w-full max-w-5xl aspect-video mb-12">
          {/* Main Video Frame */}
          <div
            ref={mediaContainerRef}
            className="absolute inset-0 bg-[#0a0a0a] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(231,50,92,0.15)]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop"
              alt="Video Editing Studio"
              className="w-full h-full object-cover"
            />
            {/* Play Indicator */}
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 cursor-pointer hover:bg-white/20 transition-colors">
                <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
              </div>
            </div>
            
            {/* Playback Interface overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between text-white/80 text-sm font-mono">
              <div className="flex items-center gap-4">
                <PlayCircle className="w-5 h-5 text-[#E7325C]" />
                <span>00:01:24:15</span>
              </div>
              
              <div className="flex items-center gap-4">
                <Volume2 className="w-5 h-5" />
                <Maximize className="w-5 h-5" />
              </div>
            </div>

            {/* Timeline UI inside frame */}
            <div className="absolute bottom-0 left-0 h-1 bg-white/20 z-20 w-full">
              <div ref={timelineRef} className="h-full bg-gradient-to-r from-[#E7325C] to-[#EF8030] w-[45%]" />
            </div>
          </div>

          {/* Floating Secondary Frames */}
          <div
            ref={(el) => {
              if (el) floatingFramesRef.current[0] = el;
            }}
            className="absolute -left-12 top-12 w-64 aspect-video bg-[#111111] rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-30 hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
              alt="Footage A"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          <div
            ref={(el) => {
              if (el) floatingFramesRef.current[1] = el;
            }}
            className="absolute -right-8 bottom-24 w-56 aspect-[4/5] bg-[#111111] rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-30 hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2071&auto=format&fit=crop"
              alt="Footage B"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
        </div>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6">
          <button className="px-8 py-4 bg-gradient-to-r from-[#E7325C] to-[#EF8030] text-white font-semibold rounded-full hover:opacity-90 transition-opacity shadow-[0_0_25px_rgba(231,50,92,0.3)]">
            Explore Our Work
          </button>
          <button className="px-8 py-4 bg-transparent border border-white/30 text-white font-semibold rounded-full hover:text-[#E7325C] hover:border-[#E7325C]/50 transition-colors">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
