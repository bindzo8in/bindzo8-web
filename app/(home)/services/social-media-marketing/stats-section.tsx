'use client'
import Image from "next/image";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const slideData = [
  {
    title: "ROI Tracking",
    content: [
      "Every campaign is monitored with advanced analytics to show exactly what returns you are getting.",
      "We track clicks, leads, conversions, and sales to ensure your investment is generating real growth.",
      "Transparent performance reports help you understand which strategies work best for your business.",
    ],
    media: "/key_benefit/ROI.png",
  },
  {
    title: "KPI Optimization",
    content: [
      "We continuously refine your campaigns to improve results across all key performance indicators.",
      "Metrics like engagement, reach, cost-per-click, and conversion rates are optimized for maximum impact.",
      "Data-driven adjustments ensure your marketing stays efficient, powerful, and aligned with your goals.",
    ],
    media: "/key_benefit/KPI.png",
  },
  {
    title: "Brand Reach",
    content: [
      "We expand your brand visibility across social media, search engines, and digital platforms.",
      "Targeted advertising helps you reach the right audience at the right time.",
      "Consistent content and creative campaigns help your brand become easily recognizable and memorable.",
    ],
    media: "/key_benefit/brand.png",
  },
  {
    title: "Revenue Growth",
    content: [
      "Our strategies focus on attracting high-quality leads that convert into paying customers.",
      "With strong targeting and optimized campaigns, your business generates increased sales and long-term revenue.",
      "We build marketing funnels that guide customers smoothly from awareness to purchase.",
    ],
    media: "/key_benefit/revenue.png",
  },
  {
    title: "Faster Results",
    content: [
      "Our proven marketing frameworks deliver quick improvements in reach, leads, and engagement.",
      "Automated processes and optimized ad setups accelerate performance from day one.",
      "You get rapid visibility and faster conversions without compromising quality.",
    ],
    media: "/key_benefit/fast.png",
  },
];

export const StatsSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".stats-title", 
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );

    tl.fromTo(".benefit-pill", 
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)" },
      "-=0.4"
    );

    tl.fromTo(".benefit-list-item", 
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: "power2.out" },
      "-=0.2"
    );

    tl.fromTo(imgRef.current, 
      { scale: 0.8, opacity: 0, rotation: 5 },
      { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: "power3.out" },
      "-=0.8"
    );

  }, { scope: containerRef });

  const selectedSlide = slideData[selectedIndex];

  return (
    <section ref={containerRef} className="bg-black py-16 border-b border-white/10 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col gap-6">
            <h2 className="stats-title text-4xl font-bold mb-2">Key Benefits</h2>
            <div className="flex flex-wrap gap-3">
              {slideData.map((slide, i) => (
                <button 
                  key={i} 
                  onClick={() => setSelectedIndex(i)}
                  className={`benefit-pill px-4 py-2 border rounded-full text-sm font-semibold transition-all ${
                    selectedIndex === i 
                      ? "bg-[#f97316] border-[#f97316] text-white" 
                      : "bg-white/10 border-white/20 text-[#f97316] hover:bg-white/20"
                  }`}
                >
                  {slide.title}
                </button>
              ))}
            </div>
            
            <AnimatePresence mode="wait">
              <m.div
                key={selectedSlide.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-4"
              >
                <ul className="space-y-4 text-gray-300">
                  {selectedSlide.content.map((item, index) => (
                    <li key={index} className="benefit-list-item flex gap-4 items-start">
                      <span className="font-bold text-[#f97316] text-xl">{index + 1}.</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </m.div>
            </AnimatePresence>
          </div>

          <div ref={imgRef} className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden bg-[#111]">
            <AnimatePresence mode="wait">
              <m.div
                key={selectedSlide.media}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image 
                  src={selectedSlide.media} 
                  alt={selectedSlide.title} 
                  fill 
                  className="object-cover opacity-80 mix-blend-screen"
                />
              </m.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
