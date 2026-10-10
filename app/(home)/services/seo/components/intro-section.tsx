'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const IntroSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
      const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: 'top 80%',
      once: true,
    },
      });

      tl.fromTo(
    '.intro-line',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative z-10 w-full py-24 md:py-32 bg-[#05050a] flex items-center justify-center px-6 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-1/2 bg-gradient-to-b from-[#E7325C]/15 to-transparent blur-3xl rounded-full" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center font-kumbh">
        <p className="intro-line text-[#E7325C] text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-8">
          Dominate Search Results
        </p>
        <h2 className="intro-line text-3xl md:text-5xl lg:text-6xl font-medium text-white leading-tight md:leading-[1.2] tracking-tight">
          SEO is the long-term engine that drives your business to the top of Google.
        </h2>
        <div className="intro-line w-24 h-[2px] bg-gradient-to-r from-[#E7325C] to-[#EF8030] mx-auto my-10" />
        <p className="intro-line max-w-3xl mx-auto text-lg md:text-xl text-white/70 leading-relaxed font-light">
          At Bindzo 8 Private Limited, we don't just chase keywords. We build <span className="text-white font-medium">data-driven, sustainable SEO strategies</span> that improve visibility, attract high-intent organic traffic, and convert visitors into loyal customers.
        </p>
      </div>
    </section>
  );
};
