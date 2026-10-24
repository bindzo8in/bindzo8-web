"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Sparkles } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ScrollableLenis = Window["lenis"] & {
  scrollTo: (target: number, options: { duration: number }) => void;
};

function isScrollableLenis(lenis: Window["lenis"]): lenis is ScrollableLenis {
  return "scrollTo" in lenis && typeof lenis.scrollTo === "function";
}

const stages = [
  {
    id: "shoot",
    num: "01",
    label: "Shoot.",
    badge: "STUDIO & ON-LOCATION SHOOTS",
    title: "Cinematic Capture & Production",
    desc: "From corporate interviews and product commercials to high-energy social reels, our production team captures 4K/6K footage with professional lighting, audio, and stabilization.",
    highlights: [
      "Cinema 4K/6K sensor capture",
      "DJI Ronin 3-axis motorized gimbal",
      "Direction, lighting & teleprompter setups",
      "Multi-angle studio & on-location coverage"
    ],
    tools: [
      { src: "/services/video-editing/camera.webp", label: "Cinema Camera" },
      { src: "/services/video-editing/gimbal.webp", label: "Motorized Gimbal" }
    ]
  },
  {
    id: "slate",
    num: "02",
    label: "Slate & Log",
    badge: "MEDIA INGESTION",
    title: "Footage Logging & Audio Sync",
    desc: "Raw takes are cataloged, slate markers indexed, multi-camera audio tracks synced with boom/lav inputs, and proxies generated for a lightning-fast post-production pipeline.",
    highlights: [
      "Scene & take metadata indexing",
      "Multi-cam waveform audio syncing",
      "High-speed redundant cloud & local backup",
      "Curated select reels & narrative structure"
    ],
    tools: [
      { src: "/services/video-editing/clip.webp", label: "Production Slate" }
    ]
  },
  {
    id: "edit",
    num: "03",
    label: "Edit.",
    badge: "POST - PRODUCTION",
    title: "Creative Edit & Studio Sound",
    desc: "We craft the story with precision cuts, seamless pacing, motion graphics, and audio mastering. Every frame is graded and engineered for maximum viewer retention.",
    highlights: [
      "Retention-focused pacing & jump cuts",
      "Dynamic sound design & studio EQ mastering",
      "Kinetic typography, callouts & animated B-roll",
      "Cinematic color grading & LUT optimization"
    ],
    tools: [
      { src: "/services/video-editing/edit-interface.webp", label: "Editing Interface" },
      { src: "/services/video-editing/headphone.webp", label: "Studio Monitoring" }
    ]
  },
  {
    id: "deliver",
    num: "04",
    label: "Deliver. Repeat.",
    badge: "HIGH - QUALITY OUTPUT",
    title: "Multi-Format Export & Scaling",
    desc: "Delivered ready-to-publish in every required format. We analyze viewer engagement metrics and repeat the winning formula to consistently grow your brand's reach.",
    highlights: [
      "9:16 Vertical (Reels/Shorts/TikTok)",
      "16:9 Cinematic (YouTube/Commercials/TV)",
      "Optimized bitrates & custom thumbnail art",
      "Iterative performance tuning for continuous scale"
    ],
    tools: [
      { icon: <Sparkles className="w-3 h-3 text-[#E7325C]" />, label: "Cinema 4K/6K Export" },
      { icon: <CheckCircle2 className="w-3 h-3 text-[#E7325C]" />, label: "Multi-Platform Scaling" }
    ]
  }
];

export default function EditingProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const pinnedWrapperRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const stRef = useRef<ScrollTrigger | null>(null);

  // Floating 3D asset refs
  const clipRef = useRef<HTMLDivElement>(null);
  const headphoneRef = useRef<HTMLDivElement>(null);
  const editInterfaceRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const gimbalRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // =========================================================
      // DESKTOP PIN ANIMATION (min-width: 1280px)
      // PINNING STARTS AFTER THE TITLE HAS SCROLLED PAST!
      // =========================================================
      mm.add("(min-width: 1280px)", () => {
        const container = pinnedWrapperRef.current;
        if (!container) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 90px", // Starts cleanly after title, below the floating navbar
            end: "+=2200",     // Smooth virtual scroll distance
            pin: true,
            pinSpacing: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // 4 stages: [0..0.25) -> 0, [0.25..0.5) -> 1, [0.5..0.75) -> 2, [0.75..1.0] -> 3
              const stepIndex = Math.min(3, Math.floor(self.progress * 4));
              setActiveStep(stepIndex);
            }
          }
        });

        tl.to({}, { duration: 4 });

        stRef.current = tl.scrollTrigger || null;
      });

      // =========================================================
      // 3D FLOATING PHYSICS ANIMATION
      // =========================================================
      // Clapperboard
      if (clipRef.current) {
        gsap.to(clipRef.current, {
          y: -10,
          rotation: -14,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }

      // Headphones
      if (headphoneRef.current) {
        gsap.to(headphoneRef.current, {
          y: 10,
          rotation: -6,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.2
        });
      }

      // Edit Interface
      if (editInterfaceRef.current) {
        gsap.to(editInterfaceRef.current, {
          y: -8,
          rotation: 8,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.4
        });
      }

      // Camera
      if (cameraRef.current) {
        gsap.to(cameraRef.current, {
          y: -8,
          rotation: -3,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.1
        });
      }

      // Gimbal
      if (gimbalRef.current) {
        gsap.to(gimbalRef.current, {
          y: 8,
          rotation: 7,
          duration: 3.0,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.5
        });
      }
    },
    { scope: sectionRef }
  );

  // Jump to stage on click
  const handleStageClick = (idx: number) => {
    setActiveStep(idx);
    if (stRef.current && window.innerWidth >= 1280) {
      const progress = (idx + 0.12) / 4;
      const targetScroll = stRef.current.start + progress * (stRef.current.end - stRef.current.start);
      const lenis = window.lenis;
      if (isScrollableLenis(lenis)) {
        lenis.scrollTo(targetScroll, { duration: 1 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0a0a0a] text-white pt-20 pb-28 lg:pt-28 lg:pb-36 overflow-visible"
    >
      {/* Background ambient lighting - themed to Bindzo 8 palette (#E7325C / #EF8030) */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#E7325C]/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[#EF8030]/10 blur-[160px] rounded-full pointer-events-none" />

      {/* Section header scrolls naturally before the desktop pin starts. */}
      <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-14 lg:mb-28 px-6 relative z-10">
        <p className="text-xs font-bold tracking-widest text-[#E7325C] uppercase mb-3 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E7325C] animate-pulse" />
          OUR PRODUCTION PROCESS
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase mb-3">
          Shoot. Edit. Deliver.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
            Repeat.
          </span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mx-auto">
          A battle-tested production pipeline combining high-end camera equipment, dedicated audio monitoring, and meticulous post-production.
        </p>
      </div>

      {/* This container pins after the title on desktop; smaller screens scroll naturally. */}
      <div ref={pinnedWrapperRef} className="max-w-7xl mx-auto px-6 w-full relative z-20">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* LEFT COLUMN: The 3D Reference Showcase Poster */}
          <div className="xl:col-span-5 w-full flex justify-center xl:justify-end">
            <div
              ref={posterRef}
              className="relative w-full max-w-[420px] sm:max-w-[440px] h-[576px] rounded-[32px] bg-[#0c0c0e] border border-white/10 p-6 sm:p-7 shadow-[0_20px_80px_rgba(0,0,0,0.85)] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-[#E7325C]/40 select-none"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
                `,
                backgroundSize: "28px 28px"
              }}
            >
              {/* Subtle inner radial glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#E7325C]/15 blur-[90px] rounded-full pointer-events-none" />

              {/* Top brand header */}
              <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-gray-400 uppercase relative z-20">
                <span className="flex items-center gap-1.5 font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-[#E7325C] animate-pulse" />
                  BINZO 8
                </span>
                <span className="text-gray-500 font-semibold tracking-wider">PRODUCTION</span>
              </div>

              {/* The 4 Rows (Shoot, Edit, Deliver, Repeat) */}
              <div className="flex-1 flex flex-col justify-around py-2 relative z-10">
                
                {/* 1. Shoot. + Clapperboard (clip.webp) + Badge */}
                <div className="relative w-full flex flex-col items-center justify-center pt-5">
                  {/* Floating 3D Clapperboard */}
                  <div
                    ref={clipRef}
                    className={`absolute -top-10 sm:-top-11 left-1/2 -translate-x-[45%] w-24 sm:w-26 z-20 pointer-events-none drop-shadow-[0_15px_25px_rgba(0,0,0,0.9)] transition-transform duration-500 ${
                      activeStep === 0 || activeStep === 1
                        ? "scale-110 drop-shadow-[0_20px_35px_rgba(231,50,92,0.4)]"
                        : "scale-100"
                    }`}
                  >
                    <Image
                      src="/services/video-editing/clip.webp"
                      alt="Clapperboard Slate"
                      width={130}
                      height={130}
                      className="object-contain"
                      priority
                    />
                  </div>

                  <h3
                    className={`text-5xl sm:text-[54px] font-black tracking-tight leading-none relative z-10 transition-all duration-300 ${
                      activeStep === 0 || activeStep === 1
                        ? "text-[#E7325C] drop-shadow-[0_0_25px_rgba(231,50,92,0.6)] scale-[1.03]"
                        : "text-white"
                    }`}
                  >
                    Shoot.
                  </h3>

                  {/* Crimson Tilted Pill Badge: studio & On-Location Shoots */}
                  <div
                    className={`relative -mt-2 -rotate-3 z-30 bg-gradient-to-r from-[#E7325C] to-[#d3325c] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-white/20 whitespace-nowrap transition-all duration-300 ${
                      activeStep === 0 || activeStep === 1
                        ? "shadow-[0_6px_25px_rgba(231,50,92,0.7)] scale-105"
                        : "shadow-[0_4px_15px_rgba(231,50,92,0.4)]"
                    }`}
                  >
                    studio & On-Location Shoots
                  </div>
                </div>

                {/* 2. Edit. + Headphones (headphone.webp) + Edit Interface (edit-interface.webp) + Badge */}
                <div className="relative w-full flex flex-col items-center justify-center">
                  {/* Floating Studio Headphones (Left) */}
                  <div
                    ref={headphoneRef}
                    className={`absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 w-16 sm:w-18 z-20 pointer-events-none drop-shadow-[0_15px_25px_rgba(0,0,0,0.9)] transition-transform duration-500 ${
                      activeStep === 2 ? "scale-110 drop-shadow-[0_20px_35px_rgba(231,50,92,0.4)]" : "scale-100"
                    }`}
                  >
                    <Image
                      src="/services/video-editing/headphone.webp"
                      alt="Studio Headphones"
                      width={90}
                      height={90}
                      className="object-contain"
                    />
                  </div>

                  {/* Floating Edit Interface (Right) */}
                  <div
                    ref={editInterfaceRef}
                    className={`absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 w-18 sm:w-20 z-20 pointer-events-none drop-shadow-[0_15px_25px_rgba(0,0,0,0.9)] transition-transform duration-500 ${
                      activeStep === 2 ? "scale-110 drop-shadow-[0_20px_35px_rgba(231,50,92,0.4)]" : "scale-100"
                    }`}
                  >
                    <div className="rounded-lg overflow-hidden border border-white/20 shadow-xl rotate-6">
                      <Image
                        src="/services/video-editing/edit-interface.webp"
                        alt="Editing Interface"
                        width={100}
                        height={75}
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h3
                    className={`text-5xl sm:text-[54px] font-black tracking-tight leading-none relative z-10 transition-all duration-300 ${
                      activeStep === 2
                        ? "text-[#E7325C] drop-shadow-[0_0_25px_rgba(231,50,92,0.6)] scale-[1.03]"
                        : "text-white"
                    }`}
                  >
                    Edit.
                  </h3>

                  {/* Crimson Tilted Pill Badge: Post - Production */}
                  <div
                    className={`relative -mt-2 rotate-3 z-30 bg-gradient-to-r from-[#E7325C] to-[#d3325c] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-white/20 whitespace-nowrap transition-all duration-300 ${
                      activeStep === 2
                        ? "shadow-[0_6px_25px_rgba(231,50,92,0.7)] scale-105"
                        : "shadow-[0_4px_15px_rgba(231,50,92,0.4)]"
                    }`}
                  >
                    Post - Production
                  </div>
                </div>

                {/* 3. Deliver. + Badge */}
                <div className="relative w-full flex flex-col items-center justify-center">
                  <h3
                    className={`text-5xl sm:text-[54px] font-black tracking-tight leading-none relative z-10 transition-all duration-300 ${
                      activeStep === 3
                        ? "text-[#E7325C] drop-shadow-[0_0_25px_rgba(231,50,92,0.6)] scale-[1.03]"
                        : "text-white"
                    }`}
                  >
                    Deliver.
                  </h3>

                  {/* Crimson Tilted Pill Badge: High - Quality Production */}
                  <div
                    className={`relative -mt-2 -rotate-2 z-30 bg-gradient-to-r from-[#E7325C] to-[#d3325c] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-white/20 whitespace-nowrap transition-all duration-300 ${
                      activeStep === 3
                        ? "shadow-[0_6px_25px_rgba(231,50,92,0.7)] scale-105"
                        : "shadow-[0_4px_15px_rgba(231,50,92,0.4)]"
                    }`}
                  >
                    High - Quality Production
                  </div>
                </div>

                {/* 4. Repeat. + Camera (camera.webp) + Gimbal (gimbal.webp) + Badge */}
                <div className="relative w-full flex flex-col items-center justify-center pb-2">
                  {/* Floating Camera (Bottom Left) */}
                  <div
                    ref={cameraRef}
                    className={`absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 w-20 sm:w-22 z-20 pointer-events-none drop-shadow-[0_20px_35px_rgba(0,0,0,0.95)] transition-transform duration-500 ${
                      activeStep === 3 ? "scale-110 drop-shadow-[0_20px_35px_rgba(231,50,92,0.4)]" : "scale-100"
                    }`}
                  >
                    <Image
                      src="/services/video-editing/camera.webp"
                      alt="DSLR Cinema Camera"
                      width={110}
                      height={110}
                      className="object-contain"
                    />
                  </div>

                  {/* Floating Gimbal (Bottom Right) */}
                  <div
                    ref={gimbalRef}
                    className={`absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 w-16 sm:w-18 z-20 pointer-events-none drop-shadow-[0_20px_35px_rgba(0,0,0,0.95)] transition-transform duration-500 ${
                      activeStep === 3 ? "scale-110 drop-shadow-[0_20px_35px_rgba(231,50,92,0.4)]" : "scale-100"
                    }`}
                  >
                    <Image
                      src="/services/video-editing/gimbal.webp"
                      alt="Motorized Ronin Gimbal"
                      width={90}
                      height={90}
                      className="object-contain"
                    />
                  </div>

                  <h3
                    className={`text-5xl sm:text-[54px] font-black tracking-tight leading-none relative z-10 transition-all duration-300 ${
                      activeStep === 3
                        ? "text-[#E7325C] drop-shadow-[0_0_25px_rgba(231,50,92,0.6)] scale-[1.03]"
                        : "text-white"
                    }`}
                  >
                    Repeat.
                  </h3>

                  {/* Crimson Tilted Pill Badge: Reel Shoots */}
                  <div
                    className={`relative -mt-2 rotate-2 z-30 bg-gradient-to-r from-[#E7325C] to-[#d3325c] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-white/20 whitespace-nowrap transition-all duration-300 ${
                      activeStep === 3
                        ? "shadow-[0_6px_25px_rgba(231,50,92,0.7)] scale-105"
                        : "shadow-[0_4px_15px_rgba(231,50,92,0.4)]"
                    }`}
                  >
                    Reel Shoots
                  </div>
                </div>

              </div>

              {/* Bottom footer note */}
              <div className="text-center text-[10px] font-mono tracking-widest text-gray-500 uppercase pt-2 border-t border-white/5 relative z-20">
                HIGH-IMPACT VIDEO PRODUCTION
              </div>
            </div>
          </div>

          {/* Stage cards scroll normally on mobile/tablet and slide while pinned on desktop. */}
          <div className="xl:col-span-7 w-full rounded-[24px] xl:relative xl:h-[576px] xl:overflow-hidden">
            <div
              className="flex flex-col gap-4 xl:transition-transform xl:duration-700 xl:ease-out"
              style={{
                transform: typeof window !== "undefined" && window.innerWidth >= 1280
                  ? `translateY(${activeStep >= 2 ? "-592px" : "0px"})`
                  : "none"
              }}
            >
              {stages.map((stage, idx) => {
                const isActive = activeStep === idx;

                return (
                  <div
                    key={stage.id}
                    onClick={() => handleStageClick(idx)}
                    className={`w-full min-h-[280px] xl:h-[280px] xl:min-h-0 xl:shrink-0 rounded-[24px] border p-4 sm:p-6 xl:p-7 flex flex-col justify-between cursor-pointer transition-all duration-500 ${
                      isActive
                        ? "bg-[#131316] border-[#E7325C]/70 shadow-[0_0_35px_rgba(231,50,92,0.2)]"
                        : "bg-[#0f0f11] border-white/10 opacity-75 hover:opacity-100 hover:border-white/20"
                    }`}
                  >
                    {/* Top Row: Left (Number + Category badge) | Right (Tools badges) */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors ${
                            isActive
                              ? "bg-[#E7325C] text-white shadow-[0_0_12px_rgba(231,50,92,0.5)]"
                              : "bg-[#250d15] border border-[#E7325C]/40 text-[#E7325C]"
                          }`}
                        >
                          {stage.num}
                        </span>
                        <span className="max-w-full rounded-full border border-white/10 bg-[#1b1b1e] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase leading-tight tracking-normal text-gray-300 sm:px-3 sm:text-[11px] sm:tracking-wider xl:whitespace-nowrap">
                          {stage.badge}
                        </span>
                      </div>

                      {/* Right: Tool Badges */}
                      <div className="flex max-w-full flex-wrap items-center gap-2">
                        {stage.tools.map((tool, tIdx) => (
                          <div
                            key={tIdx}
                            className="flex max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-[#17171a] px-2.5 py-1 font-mono text-[9px] text-gray-300 sm:text-[11px]"
                          >
                            {'src' in tool && tool.src ? (
                              <div className="w-3.5 h-3.5 relative shrink-0">
                                <Image src={tool.src} alt={tool.label} fill sizes="14px" className="object-contain" />
                              </div>
                            ) : (
                              'icon' in tool ? tool.icon : null
                            )}
                            <span className="break-words">{tool.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Middle: Title & Description */}
                    <div>
                      <h3 className="mb-2 text-xl font-bold tracking-tight text-white sm:text-2xl xl:text-[26px]">
                        {stage.title}
                      </h3>
                      <p className="text-gray-400 text-xs sm:text-[13px] leading-relaxed font-light">
                        {stage.desc}
                      </p>
                    </div>

                    {/* Bottom: 2x2 Highlights Checklist with Brand Checks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2 border-t border-white/5">
                      {stage.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E7325C] shrink-0" />
                          <span className="break-words">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
