"use client";

import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const BrandsSection = () => {
  const useCases = [
    "Brand promotion",
    "Lead generation",
    "Product marketing",
    "Event promotions",
    "E-commerce campaigns",
    "Social media branding",
    "Customer engagement",
  ];

  const technologies = [
    "Meta Ads Manager",
    "Google Ads",
    "Google Analytics",
    "Photoshop, Illustrator, Figma, Canva",
    "Mailchimp / SendGrid",
    "Keyword research tools (SEMrush, Ahrefs)",
  ];

  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".info-box",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
    );

    tl.fromTo(".info-list-item",
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" },
      "-=0.4"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-black py-20 text-white border-b border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Usage / Use Cases */}
          <div className="info-box bg-[#111111] p-10 rounded-3xl border border-white/10 lg:hover:border-[#f97316]/30 active:border-[#f97316]/30 transition-colors duration-500">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#f97316]/20 flex items-center justify-center text-[#f97316] text-xl">💡</span>
              Usage / Use Cases
            </h3>
            <ul className="space-y-4">
              {useCases.map((item, idx) => (
                <li key={idx} className="info-list-item flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[#f97316] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies Used */}
          <div className="info-box bg-[#111111] p-10 rounded-3xl border border-white/10 lg:hover:border-[#f97316]/30 active:border-[#f97316]/30 transition-colors duration-500">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#f97316]/20 flex items-center justify-center text-[#f97316] text-xl">⚙️</span>
              Technologies Used
            </h3>
            <ul className="space-y-4">
              {technologies.map((item, idx) => (
                <li key={idx} className="info-list-item flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[#f97316] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
