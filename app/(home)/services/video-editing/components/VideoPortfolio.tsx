"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Play } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "Velocity Campaign",
    category: "Commercial Ad",
    image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1974&auto=format&fit=crop",
    aspect: "aspect-video",
  },
  {
    id: 2,
    title: "Urban Sounds",
    category: "Brand Film",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
    aspect: "aspect-[4/5]",
  },
  {
    id: 3,
    title: "Tech Series",
    category: "YouTube Content",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    aspect: "aspect-[4/5]",
  },
  {
    id: 4,
    title: "Summer Collection",
    category: "Social Media Reel",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop",
    aspect: "aspect-video",
  },
];

export default function VideoPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
        }
      );

      const cards = containerRef.current?.querySelectorAll(".portfolio-card");
      if (cards && cards.length) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest text-[#E7325C] uppercase mb-4">FEATURED WORK</p>
          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight uppercase"
          >
            Made To Make{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              An Impact.
            </span>
          </h2>
        </div>

        {/* Masonry-like layout using CSS grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="flex flex-col gap-6 lg:gap-8">
            <div 
              className={`portfolio-card group relative rounded-3xl overflow-hidden bg-[#111111] border border-white/5 lg:hover:border-[#E7325C]/50 cursor-pointer transition-all duration-500 ${portfolioItems[0].aspect}`}
            >
              <img src={portfolioItems[0].image} alt={portfolioItems[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <div className="w-16 h-16 bg-[#E7325C] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(231,50,92,0.6)] group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                 </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#E7325C] text-xs font-semibold uppercase tracking-wider mb-2 block">{portfolioItems[0].category}</span>
                <h3 className="text-2xl font-bold">{portfolioItems[0].title}</h3>
              </div>
            </div>

            <div 
              className={`portfolio-card group relative rounded-3xl overflow-hidden bg-[#111111] border border-white/5 lg:hover:border-[#E7325C]/50 cursor-pointer transition-all duration-500 ${portfolioItems[1].aspect}`}
            >
              <img src={portfolioItems[1].image} alt={portfolioItems[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <div className="w-16 h-16 bg-[#E7325C] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(231,50,92,0.6)] group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                 </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#E7325C] text-xs font-semibold uppercase tracking-wider mb-2 block">{portfolioItems[1].category}</span>
                <h3 className="text-2xl font-bold">{portfolioItems[1].title}</h3>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:gap-8 md:pt-16">
            <div 
              className={`portfolio-card group relative rounded-3xl overflow-hidden bg-[#111111] border border-white/5 lg:hover:border-[#E7325C]/50 cursor-pointer transition-all duration-500 ${portfolioItems[2].aspect}`}
            >
              <img src={portfolioItems[2].image} alt={portfolioItems[2].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <div className="w-16 h-16 bg-[#E7325C] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(231,50,92,0.6)] group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                 </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#E7325C] text-xs font-semibold uppercase tracking-wider mb-2 block">{portfolioItems[2].category}</span>
                <h3 className="text-2xl font-bold">{portfolioItems[2].title}</h3>
              </div>
            </div>

            <div 
              className={`portfolio-card group relative rounded-3xl overflow-hidden bg-[#111111] border border-white/5 lg:hover:border-[#E7325C]/50 cursor-pointer transition-all duration-500 ${portfolioItems[3].aspect}`}
            >
              <img src={portfolioItems[3].image} alt={portfolioItems[3].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <div className="w-16 h-16 bg-[#E7325C] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(231,50,92,0.6)] group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                 </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#E7325C] text-xs font-semibold uppercase tracking-wider mb-2 block">{portfolioItems[3].category}</span>
                <h3 className="text-2xl font-bold">{portfolioItems[3].title}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
