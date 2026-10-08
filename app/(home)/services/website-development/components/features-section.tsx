'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Database, Maximize, Wrench } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const FeaturesSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      '.feature-header',
      { y: 30, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        }
      }
    );

    gsap.utils.toArray('.feature-bento').forEach((card: any, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current, // Trigger them together
            start: 'top 80%',
            once: true,
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-black flex items-center justify-center px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full font-kumbh">
        
        <div className="feature-header mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Features Engineered for <span className="text-[#d3325c]">Excellence</span>
            </h2>
            <p className="text-white/60 text-lg">
              We don't compromise on quality. Every website we develop comes standard with enterprise-grade features designed to give you a competitive edge.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[350px]">
          
          {/* Box 1: Large Wide */}
          <div className="feature-bento relative group rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 md:col-span-2 row-span-1 flex flex-col justify-end p-8 md:p-10">
            <Image 
              src="/images/services/web-dev/modern_ui_ux.jpg" 
              alt="Modern UI/UX" 
              fill 
              className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Custom Solutions & Modern UI/UX</h3>
              <p className="text-white/70 max-w-lg text-sm md:text-base">
                Tailor-made websites with aesthetic visuals, intuitive layouts, and smooth interactions that match your brand identity perfectly.
              </p>
            </div>
          </div>

          {/* Box 2: Tall Vertical */}
          <div className="feature-bento relative group rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 md:col-span-1 md:row-span-2 flex flex-col justify-end p-8 md:p-10">
            <Image 
              src="/images/services/web-dev/responsive_design.jpg" 
              alt="Responsive Design" 
              fill 
              className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">100% Responsive</h3>
              <p className="text-white/70 text-sm md:text-base">
                Elegant and fully functional on mobiles, tablets, desktops, and ultrawide displays. We ensure a seamless experience everywhere.
              </p>
            </div>
          </div>

          {/* Box 3: Square */}
          <div className="feature-bento relative group rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 md:col-span-1 row-span-1 flex flex-col justify-end p-8 md:p-10">
            <Image 
              src="/images/services/web-dev/fast_performance.jpg" 
              alt="Fast Performance & SEO" 
              fill 
              className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-3">Lightning Fast & SEO-Ready</h3>
              <p className="text-white/70 text-sm">
                Optimized assets and search-friendly architecture to boost your ranking potential and Core Web Vitals from day one.
              </p>
            </div>
          </div>

          {/* Box 4: CSS Abstract Card */}
          <div className="feature-bento relative group rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 md:col-span-1 row-span-1 bg-gradient-to-br from-[#d3325c]/20 via-black to-[#f5b546]/20 p-8 md:p-10 flex flex-col justify-between">
            <div className="flex gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md border border-white/10">
                <ShieldCheck className="w-6 h-6 text-[#d3325c]" />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md border border-white/10">
                <Database className="w-6 h-6 text-[#f5b546]" />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md border border-white/10">
                <Maximize className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-2xl font-bold text-white mb-3">Secure, Scalable & CMS-Driven</h3>
              <p className="text-white/70 text-sm">
                Advanced security practices, scalable architecture to grow with your business, and custom admin dashboards with ongoing support.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
