'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const whyChoosePoints = [
  "Industry-specific strategies tailored to your market",
  "Expert team utilizing cutting-edge SEO tools",
  "Transparent communication & monthly reporting",
  "Focus on revenue and leads, not just vanity metrics",
  "Sustainable, long-term growth-oriented approach",
  "Strict adherence to ethical, white-hat SEO practices",
];

export const WhyChooseSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      '.why-choose-content',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );

    gsap.fromTo(
      '.why-choose-list li',
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-choose-list',
          start: 'top 85%',
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#0a0a0f] px-6 border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E7325C]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Content */}
        <div className="why-choose-content">
          <p className="text-[#E7325C] text-sm font-bold tracking-[0.2em] uppercase mb-4">
            Why Bindzo 8
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            SEO that focuses on <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">real business growth.</span>
          </h2>
          <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-lg">
            We don't just chase meaningless traffic spikes. We combine technical excellence, strategic content, and ethical practices to build an organic growth engine for your business.
          </p>

          <ul className="why-choose-list flex flex-col gap-5">
            {whyChoosePoints.map((point, idx) => (
              <li key={idx} className="flex items-center gap-4 text-white/90 text-lg">
                <CheckCircle2 className="w-6 h-6 text-[#E7325C] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Visual / Image */}
        <div className="why-choose-content relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] lg:aspect-square bg-white/[0.02] border border-white/10 flex items-center justify-center p-8">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#E7325C]/20 to-transparent opacity-50" />
          <Image 
            src="/wcu.png" 
            alt="SEO Analytics Illustration" 
            width={600} 
            height={600} 
            className="object-contain relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700"
          />
        </div>

      </div>
    </section>
  );
};
