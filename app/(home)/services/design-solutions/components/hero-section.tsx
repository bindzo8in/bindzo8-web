"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Exact logos and sequence matching the reference image ring in clockwise order:
// Front-center: Ps -> Front-right: Ai -> Mid-right: Pr -> Top-right: Figma ->
// Top-center: Ae -> Upper-left: Ps -> Mid-left: Ai -> Front-left: Lr
const designAssets = [
  {
    name: "Adobe Photoshop",
    src: "/images/design-solutions/photoshop.webp",
    glow: "rgba(0, 180, 255, 0.75)",
  },
  {
    name: "Adobe Illustrator",
    src: "/images/design-solutions/illustrator.webp",
    glow: "rgba(255, 140, 0, 0.75)",
  },
  {
    name: "Adobe Premiere Pro",
    src: "/images/design-solutions/premiere-pro.webp",
    glow: "rgba(235, 50, 150, 0.75)",
  },
  {
    name: "Figma Design",
    src: "/images/design-solutions/figma.png",
    glow: "rgba(255, 100, 50, 0.75)",
  },
  {
    name: "Adobe After Effects",
    src: "/images/design-solutions/after-effects.webp",
    glow: "rgba(200, 50, 255, 0.75)",
  },
  {
    name: "Adobe Photoshop",
    src: "/images/design-solutions/photoshop.webp",
    glow: "rgba(0, 180, 255, 0.75)",
  },
  {
    name: "Adobe Illustrator",
    src: "/images/design-solutions/illustrator.webp",
    glow: "rgba(255, 140, 0, 0.75)",
  },
  {
    name: "Adobe Lightroom",
    src: "/images/design-solutions/lightroom.webp",
    glow: "rgba(0, 210, 255, 0.75)",
  },
];

export const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Parallax for desktop only to avoid mobile jank
        gsap.to(bgRef.current, {
          yPercent: 50,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });

        gsap.to(textRef.current, {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });

        gsap.to(orbitRef.current, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-dvh w-full font-kumbh bg-[#05050a] text-white overflow-hidden flex flex-col items-center pt-20 sm:pt-28 pb-0"
    >
      {/* Background Glows and Accents */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] sm:w-[800px] sm:h-[800px] bg-[#E7325C]/20 rounded-full blur-[120px] sm:blur-[180px]" />

        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 border border-[#E7325C]/50 rounded-full scale-[0.4]" />
          <div className="absolute inset-0 border border-[#E7325C]/50 rounded-full scale-[0.6]" />
          <div className="absolute inset-0 border border-[#E7325C]/50 rounded-full scale-[0.8]" />
          <div className="absolute inset-0 border border-[#E7325C]/50 rounded-full scale-[1.0]" />
        </div>

        {/* Subtle geometric grid mask */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]" />
      </div>

      {/* Text Content (Centered at the top, perfectly mirroring website-development hero) */}
      <div
        ref={textRef}
        className="z-30 flex flex-col items-center text-center px-4 mb-4 sm:mb-8 will-change-transform max-w-5xl"
      >
        <h1 className="m-0 flex flex-col items-center">
          <span className="text-white text-base sm:text-2xl md:text-3xl tracking-[0.25em] font-medium mb-1 sm:mb-2 text-white/90">
            WE DON&apos;T JUST DESIGN
          </span>

          <span className="text-5xl sm:text-7xl md:text-[6.5rem] lg:text-[8rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#EF8030] via-[#FF5376] to-[#E7325C] leading-[0.9] mb-1 drop-shadow-[0_0_35px_rgba(231,50,92,0.35)]">
            WE MAKE IDEAS
          </span>

          <span className="text-4xl sm:text-6xl md:text-[5.5rem] lg:text-[7rem] font-black text-white leading-[0.9] mb-4 sm:mb-6 drop-shadow-xl">
            IMPOSSIBLE TO IGNORE
          </span>
        </h1>

        <div className="flex items-center gap-4 sm:gap-6 text-white/90 text-sm sm:text-xl md:text-2xl font-light">
          <span className="w-10 sm:w-20 md:w-24 h-[2px] bg-[#E7325C]" />
          <span>Transforming visions into timeless visual authority</span>
          <span className="w-10 sm:w-20 md:w-24 h-[2px] bg-[#E7325C]" />
        </div>
      </div>

      {/* 3D Orbit System & Photorealistic Hand Container */}
      {/* flex-grow pushes the container to the bottom so the hand rests exactly on the floor */}
      <div
        ref={orbitRef}
        className="relative w-full flex-grow flex items-end justify-center z-20 overflow-visible will-change-transform"
      >
        {/* Perspective container that establishes the 3D space */}
        <div className="relative h-[460px] sm:h-[580px] md:h-[700px] lg:h-[840px] w-full max-w-[1400px] perspective-container">
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .perspective-container {
              perspective: 2000px;
              transform-style: preserve-3d;
            }
            
            /* Tilted collar ring wrapping snugly around the hand at ~42deg */
            .orbit-system {
              transform-style: preserve-3d;
              transform: rotateX(-42deg) rotateZ(-8deg);
              width: 100%;
              height: 100%;
              position: absolute;
              top: 0;
              left: 0;
            }
            
            :root {
              --ring-r: 260px;
              --tile-w: 108px;
              --tile-h: 108px;
            }
            
            /* Responsive sizes for bracelet tiles and ring radius */
            @media (max-width: 480px) {
              :root { --ring-r: 135px; --tile-w: 62px; --tile-h: 62px; }
            }
            @media (min-width: 481px) and (max-width: 768px) {
              :root { --ring-r: 175px; --tile-w: 78px; --tile-h: 78px; }
            }
            @media (min-width: 769px) and (max-width: 1024px) {
              :root { --ring-r: 215px; --tile-w: 92px; --tile-h: 92px; }
            }
            @media (min-width: 1025px) and (max-width: 1440px) {
              :root { --ring-r: 260px; --tile-w: 108px; --tile-h: 108px; }
            }
            @media (min-width: 1441px) {
              :root { --ring-r: 285px; --tile-w: 118px; --tile-h: 118px; }
            }

            .orbit-card {
              position: absolute;
              left: 50%;
              top: 32%; /* Positioned right across the palm and between fingers */
              width: var(--tile-w);
              height: var(--tile-h);
              margin-left: calc(var(--tile-w) / -2);
              margin-top: calc(var(--tile-h) / -2);
              transform-style: preserve-3d;
              animation: orbit-ring-anim 32s linear infinite;
              will-change: transform, opacity, filter, z-index;
            }

            @media (prefers-reduced-motion: reduce) {
              .orbit-card {
                animation-play-state: paused !important;
              }
            }

            /* 
              Cards orbit in 3D around the hand with counter-rotation so logos ALWAYS face the viewer
              and are NEVER mirrored or backwards at any point in the orbit!
              The rotateX(22deg) gives each card the authentic 3D backward lean seen in the reference image!
              Explicit z-index layering ensures 100% accurate depth sorting (front: 30, back: 10, hand: 20).
            */
            @keyframes orbit-ring-anim {
              0% { 
                transform: rotateY(0deg) translateZ(var(--ring-r)) rotateY(0deg) rotateX(22deg); 
                filter: brightness(1.18);
                opacity: 1;
                z-index: 30;
              }
              24.9% {
                z-index: 30;
              }
              25% { 
                transform: rotateY(90deg) translateZ(var(--ring-r)) rotateY(-90deg) rotateX(22deg); 
                filter: brightness(1.0);
                opacity: 0.95; 
                z-index: 10;
              }
              50% { 
                transform: rotateY(180deg) translateZ(var(--ring-r)) rotateY(-180deg) rotateX(22deg); 
                filter: brightness(0.78);
                opacity: 0.85; 
                z-index: 10;
              }
              74.9% {
                z-index: 10;
              }
              75% { 
                transform: rotateY(270deg) translateZ(var(--ring-r)) rotateY(-270deg) rotateX(22deg); 
                filter: brightness(1.0);
                opacity: 0.95; 
                z-index: 30;
              }
              100% { 
                transform: rotateY(360deg) translateZ(var(--ring-r)) rotateY(-360deg) rotateX(22deg); 
                filter: brightness(1.18);
                opacity: 1; 
                z-index: 30;
              }
            }
          `,
            }}
          />

          {/* Central Photorealistic Hand - Resting on the floor at Z=0 */}
          {/* Constrained width & clip-path eliminate transparent bounding box polygon collisions */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[420px] md:w-[480px] lg:w-[540px] h-[480px] sm:h-[620px] md:h-[740px] lg:h-[880px] pointer-events-none drop-shadow-[0_-15px_60px_rgba(231,50,92,0.35)] [clip-path:inset(0_12%_0_12%)]"
            style={{ transform: "translateZ(0px)", zIndex: 20 }}
          >
            <Image
              src="/images/design-solutions/hand.webp"
              alt="Design Solutions Hand Gesture"
              fill
              className="object-contain object-bottom filter contrast-105"
              priority
              sizes="(max-width: 640px) 320px, (max-width: 1024px) 480px, 540px"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[24%] bg-gradient-to-b from-transparent via-[#05050a]/75 to-[#05050a]"
            />
          </div>

          {/* Tilted Bracelet Ring (wrapping directly around the palm and fingers) */}
          <div className="orbit-system">
            {designAssets.map((asset, index) => {
              const delay = -(index / designAssets.length) * 32;

              return (
                <div
                  key={index}
                  className="orbit-card group cursor-pointer"
                  style={
                    {
                      animationDelay: `${delay}s`,
                    } as React.CSSProperties
                  }
                  title={asset.name}
                >
                  <div
                    className="relative w-full h-full transition-transform duration-300 group-hover:scale-115"
                    style={{
                      filter: `drop-shadow(0 10px 22px ${asset.glow})`,
                    }}
                  >
                    <Image
                      src={asset.src}
                      alt={asset.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 75px, 115px"
                      priority={index < 4}
                    />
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
