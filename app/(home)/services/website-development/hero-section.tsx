"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const websiteAssets = [
  "/assets/website-development/10.webp",
  "/assets/website-development/1.webp",
  "/assets/website-development/2.webp",
  "/assets/website-development/3.webp",
  "/assets/website-development/4.webp",
  "/assets/website-development/5.webp",
  "/assets/website-development/6.webp",
  "/assets/website-development/7.webp",
  "/assets/website-development/8.webp",
  "/assets/website-development/9.webp",
];

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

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
        }
      });

      gsap.to(textRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        }
      });

      gsap.to(orbitRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        }
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-dvh w-full font-kumbh bg-[#05050a] text-white overflow-hidden flex flex-col items-center pt-20 sm:pt-28 pb-0">
      
      {/* Background Glows and Accents */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-[400px] sm:w-[800px] sm:h-[800px] bg-[#d3325c]/20 rounded-full blur-[120px] sm:blur-[180px]" />
        
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 border border-[#d3325c]/50 rounded-full scale-[0.4]" />
          <div className="absolute inset-0 border border-[#d3325c]/50 rounded-full scale-[0.6]" />
          <div className="absolute inset-0 border border-[#d3325c]/50 rounded-full scale-[0.8]" />
          <div className="absolute inset-0 border border-[#d3325c]/50 rounded-full scale-[1.0]" />
        </div>
      </div>

      {/* Text Content (Centered at the top) */}
      <div 
        ref={textRef}
        className="z-30 flex flex-col items-center text-center px-4 mb-8 sm:mb-16 will-change-transform"
      >
        <h1 className="m-0 flex flex-col items-center">
          <span className="text-white text-lg sm:text-2xl md:text-3xl tracking-[0.2em] font-medium mb-1 sm:mb-2">
            YOUR
          </span>
          <span className="text-5xl sm:text-7xl md:text-[7rem] lg:text-[9rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#f5b546] to-[#d3325c] leading-[0.9] mb-1 sm:mb-2 drop-shadow-[0_0_30px_rgba(211,50,92,0.3)]">
            WEBSITE
          </span>
          <span className="text-4xl sm:text-6xl md:text-[6rem] lg:text-[8rem] font-black text-white leading-[0.9] mb-6 sm:mb-8 drop-shadow-xl">
            SPEAKS
          </span>
        </h1>
        <div className="flex items-center gap-4 sm:gap-6 text-white/90 text-xl sm:text-3xl md:text-4xl font-light">
          <span className="w-12 sm:w-20 md:w-24 h-[2px] bg-[#d3325c]"></span>
          <span>before you do</span>
          <span className="w-12 sm:w-20 md:w-24 h-[2px] bg-[#d3325c]"></span>
        </div>
      </div>

      {/* 3D Orbit System & Avatar Container */}
      {/* flex-grow pushes the container to the bottom so the avatar rests exactly on the floor */}
      <div 
        ref={orbitRef}
        className="relative w-full flex-grow flex items-end justify-center z-20 overflow-visible will-change-transform"
      >
        
        {/* Perspective container that establishes the 3D space */}
        <div className="relative h-[400px] sm:h-[500px] md:h-[650px] lg:h-[800px] w-full max-w-[1400px] perspective-container">
          <style dangerouslySetInnerHTML={{__html: `
            .perspective-container {
              perspective: 2000px;
              transform-style: preserve-3d;
            }
            
            /* The orbit system is tilted backward by 15deg so the front cards dip down and back cards rise up */
            .orbit-system {
              transform-style: preserve-3d;
              transform: rotateX(-15deg);
              width: 100%;
              height: 100%;
              position: absolute;
              top: 0;
              left: 0;
            }
            
            :root {
              --orbit-r: 450px;
              --card-w: 200px;
              --card-h: 125px;
            }
            
            /* Responsive sizes for cards and orbit radius */
            @media (max-width: 480px) {
              :root { --orbit-r: 160px; --card-w: 110px; --card-h: 70px; }
            }
            @media (min-width: 481px) and (max-width: 768px) {
              :root { --orbit-r: 250px; --card-w: 150px; --card-h: 95px; }
            }
            @media (min-width: 769px) and (max-width: 1024px) {
              :root { --orbit-r: 340px; --card-w: 180px; --card-h: 112px; }
            }
            @media (min-width: 1025px) and (max-width: 1440px) {
              :root { --orbit-r: 450px; --card-w: 220px; --card-h: 138px; }
            }
            @media (min-width: 1441px) {
              :root { --orbit-r: 550px; --card-w: 250px; --card-h: 156px; }
            }

            .orbit-card {
              position: absolute;
              left: 50%;
              top: 50%; /* Center of the orbit plane */
              width: var(--card-w);
              height: var(--card-h);
              margin-left: calc(var(--card-w) / -2);
              margin-top: calc(var(--card-h) / -2);
              transform-style: preserve-3d;
              animation: orbit-card-anim 40s linear infinite;
              border-radius: 12px;
              overflow: hidden;
              box-shadow: 0 10px 40px rgba(211, 50, 92, 0.2);
              border: 1px solid rgba(211, 50, 92, 0.4);
              will-change: transform, opacity, filter;
            }

            @media (prefers-reduced-motion: reduce) {
              .orbit-card {
                animation-play-state: paused !important;
              }
            }

            /* 
              Cards rotate in Y to orbit.
              The inner rotateY creates a slight concave curve facing the center on the sides.
              The rotateX(15deg) exactly counteracts the orbit-system's -15deg tilt so cards stand perfectly straight.
            */
            @keyframes orbit-card-anim {
              0% { 
                transform: rotateY(0deg) translateZ(var(--orbit-r)) rotateY(0deg) rotateX(15deg); 
                opacity: 1; 
                filter: brightness(1.2); 
              }
              25% { 
                transform: rotateY(90deg) translateZ(var(--orbit-r)) rotateY(-110deg) rotateX(15deg); 
                opacity: 0.85; 
                filter: brightness(0.85); 
              }
              50% { 
                transform: rotateY(180deg) translateZ(var(--orbit-r)) rotateY(-180deg) rotateX(15deg); 
                opacity: 0.3; 
                filter: brightness(0.4); 
              }
              75% { 
                transform: rotateY(270deg) translateZ(var(--orbit-r)) rotateY(-250deg) rotateX(15deg); 
                opacity: 0.85; 
                filter: brightness(0.85); 
              }
              100% { 
                transform: rotateY(360deg) translateZ(var(--orbit-r)) rotateY(-360deg) rotateX(15deg); 
                opacity: 1; 
                filter: brightness(1.2); 
              }
            }

            .orbit-card::after {
              content: '';
              position: absolute;
              inset: 0;
              background: linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(211,50,92,0.2) 100%);
              pointer-events: none;
            }
          `}} />

          {/* Central Avatar - Sitting perfectly upright in the master 3D container, Z=0 */}
          {/* Avatar is highly dominant and anchored to the bottom edge */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-100 h-100 sm:w-[500px] sm:h-[500px] md:w-[650px] md:h-[650px] lg:w-[800px] lg:h-[800px] pointer-events-none drop-shadow-[0_-10px_50px_rgba(211,50,92,0.3)]"
            style={{ transform: 'translateZ(0px)' }}
          >
            <Image 
              src="/assets/website-development/avatar_theme_changed.webp"
              alt="Digital Agency Avatar"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>

          {/* Tilted Orbit System where the cards live */}
          <div className="orbit-system">
            
            {/* Render cards */}
            {websiteAssets.map((asset, index) => {
              const delay = -(index / websiteAssets.length) * 40;
              
              return (
                <div 
                  key={index} 
                  className="orbit-card group"
                  style={{ animationDelay: `${delay}s` }}
                >
                  <Image 
                    src={asset}
                    alt={`Website Preview ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 150px, (max-width: 1440px) 250px, 300px"
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>
      
    </section>
  );
};

export { HeroSection };