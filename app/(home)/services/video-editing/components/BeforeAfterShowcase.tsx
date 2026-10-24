"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MoveHorizontal } from "lucide-react";

export default function BeforeAfterShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
      
      gsap.fromTo(
        sliderRef.current,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sliderRef.current,
            start: "top 85%",
          },
        }
      );
    },
    { scope: containerRef }
  );

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handlePointerDown = () => {
    isDragging.current = true;
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  // Global mouse up to catch dragging outside
  useEffect(() => {
    const handleGlobalUp = () => {
      isDragging.current = false;
    };
    window.addEventListener("pointerup", handleGlobalUp);
    return () => window.removeEventListener("pointerup", handleGlobalUp);
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest text-[#E7325C] uppercase mb-4">COLOR & FINISHING</p>
          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase"
          >
            The Difference Is In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              The Edit.
            </span>
          </h2>
        </div>

        <div 
          ref={sliderRef}
          className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden cursor-ew-resize border border-white/10 select-none touch-none shadow-[0_0_50px_rgba(231,50,92,0.1)]"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0">
            <Image
              src="/services/video-editing/video-after.webp"
              alt="Warm sunset light over layered mountain ridges"
              fill
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
              draggable="false"
            />
            <div className="absolute bottom-3 right-3 rounded border border-white/20 bg-black/60 px-2 py-1 text-[10px] leading-none font-semibold tracking-normal backdrop-blur-md sm:bottom-6 sm:right-6 sm:px-3 sm:py-1 sm:text-sm sm:leading-normal sm:tracking-wider">
              AFTER (Graded)
            </div>
          </div>

          {/* Before Image (Foreground with clip-path) */}
          <div 
            className="absolute inset-0 z-10"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src="/services/video-editing/video-before.webp"
              alt="Photographer capturing a mountain valley before editing"
              fill
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
              draggable="false"
            />
            <div className="absolute bottom-3 left-3 rounded border border-white/20 bg-black/60 px-2 py-1 text-[10px] leading-none font-semibold tracking-normal backdrop-blur-md sm:bottom-6 sm:left-6 sm:px-3 sm:py-1 sm:text-sm sm:leading-normal sm:tracking-wider">
              BEFORE (Raw)
            </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white z-20 -translate-x-1/2 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-[#E7325C]">
              <MoveHorizontal className="w-5 h-5 text-black" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
