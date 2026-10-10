"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Scissors, Palette, Volume2, Sparkles, MonitorPlay, Film } from "lucide-react";

const timelineSteps = [
  { id: "raw", label: "Raw Footage", icon: <Film className="w-5 h-5" /> },
  { id: "cut", label: "Cut & Trim", icon: <Scissors className="w-5 h-5" /> },
  { id: "color", label: "Color Grading", icon: <Palette className="w-5 h-5" /> },
  { id: "sound", label: "Sound Design", icon: <Volume2 className="w-5 h-5" /> },
  { id: "motion", label: "Motion Graphics", icon: <Sparkles className="w-5 h-5" /> },
  { id: "export", label: "Final Export", icon: <MonitorPlay className="w-5 h-5" /> },
];

export default function EditingTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      // Pinning the section to animate playhead on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center center",
          end: "+=150%",
          pin: true,
          scrub: 1,
        },
      });

      // Move playhead across the track
      tl.to(playheadRef.current, {
        left: "100%",
        ease: "none",
        duration: 1,
      });

      // Highlight stages sequentially based on playhead position
      stagesRef.current.forEach((stage, i) => {
        const stageStart = i / stagesRef.current.length;
        const stageEnd = (i + 1) / stagesRef.current.length;

        // Animate scale/opacity of the stage item
        tl.to(
          stage,
          {
            color: "#E7325C", // brand primary accent
            scale: 1.05,
            duration: 0.1,
            ease: "none",
          },
          stageStart
        ).to(
          stage,
          {
            color: "#9ca3af", // gray-400
            scale: 1,
            duration: 0.1,
            ease: "none",
          },
          stageEnd
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 bg-black text-white relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="mb-24">
          <p className="text-xs font-bold tracking-widest text-[#E7325C] uppercase mb-4">TIMELINE WORKFLOW</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 uppercase">
            Raw Footage.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              Refined Story.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl font-light">
            Watch how a single continuous workflow transforms raw clips into a polished, high-impact final product.
          </p>
        </div>

        {/* Timeline Visualization */}
        <div className="relative w-full pt-12 pb-24">
          {/* Main Track */}
          <div ref={trackRef} className="relative h-24 bg-[#111111] rounded-xl border border-white/10 flex items-center shadow-inner overflow-hidden">
            {/* Background strip representation */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center" />
            
            {/* Markers/Ticks */}
            <div className="absolute inset-0 flex justify-between px-4 z-10 opacity-30">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-px h-full bg-white/50" />
              ))}
            </div>

            {/* The Playhead */}
            <div
              ref={playheadRef}
              className="absolute top-[-20px] bottom-[-20px] w-[2px] bg-[#E7325C] z-30 -translate-x-1/2 shadow-[0_0_15px_rgba(231,50,92,0.8)]"
              style={{ left: "0%" }}
            >
              {/* Playhead Top Triangle */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#E7325C]" style={{ clipPath: "polygon(50% 100%, 0 0, 100% 0)" }} />
            </div>
          </div>

          {/* Stages */}
          <div className="relative mt-8 flex justify-between items-start w-full">
            {timelineSteps.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => {
                  if (el) stagesRef.current[index] = el;
                }}
                className="flex flex-col items-center gap-3 text-gray-400 transition-colors w-[15%] text-center"
              >
                <div className="w-10 h-10 rounded-full bg-[#111] border border-white/10 flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
