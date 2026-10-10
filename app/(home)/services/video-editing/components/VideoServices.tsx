"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Film, MonitorPlay, Presentation, Sparkles, PackageOpen } from "lucide-react";
import { FiYoutube as Youtube } from "react-icons/fi";

const services = [
  {
    title: "Short-Form Video Editing",
    description: "Reels, YouTube Shorts, social advertisements, and vertical promotional videos tailored for high engagement and retention.",
    icon: <MonitorPlay className="w-6 h-6" />,
  },
  {
    title: "Commercial Video Editing",
    description: "Product advertisements, promotional films, and brand campaigns that elevate your product and drive conversions.",
    icon: <Film className="w-6 h-6" />,
  },
  {
    title: "Corporate Video Editing",
    description: "Company profiles, presentations, interviews, and professional business communication videos.",
    icon: <Presentation className="w-6 h-6" />,
  },
  {
    title: "Motion Graphics",
    description: "Animated typography, visual effects, clean transitions, and engaging graphic overlays.",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    title: "YouTube Video Editing",
    description: "Long-form storytelling, pacing, sound design, and audience-focused editing to grow your channel.",
    icon: <Youtube className="w-6 h-6" />,
  },
  {
    title: "Product and Brand Videos",
    description: "Product showcases, brand films, and campaign visuals crafted to highlight your unique value.",
    icon: <PackageOpen className="w-6 h-6" />,
  },
];

export default function VideoServices() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      // Heading reveal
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

      // Text reveal
      gsap.fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
          },
        }
      );

      // Cards stagger
      const cards = containerRef.current?.querySelectorAll(".video-service-card");
      if (cards && cards.length) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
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
    <section ref={containerRef} className="py-32 bg-[#0a0a0a] text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">OUR SERVICES</p>
          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6 uppercase"
          >
            Every Frame Has A{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              Purpose.
            </span>
          </h2>
          <p ref={textRef} className="text-gray-400 text-lg md:text-xl font-light">
            From social-first content to cinematic brand films, every edit is designed
            to communicate clearly and keep your audience watching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="video-service-card group relative bg-[#111111] rounded-3xl p-8 border border-white/5 lg:hover:border-[#E7325C]/50 lg:hover:bg-[#151515] active:border-[#E7325C]/50 active:bg-[#151515] transition-all duration-300 overflow-hidden"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E7325C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-14 h-14 rounded-2xl bg-[#1a1a1a] border border-white/5 flex items-center justify-center text-[#E7325C] mb-6 group-hover:scale-110 group-hover:bg-[#E7325C] group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-semibold mb-4 group-hover:text-[#E7325C] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed font-light text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
