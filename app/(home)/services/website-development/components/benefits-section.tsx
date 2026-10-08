'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const benefits = [
  {
    title: "ROI Tracking",
    content: "Every campaign is monitored with advanced analytics to show exactly what returns you are getting. We track clicks, leads, conversions, and sales to ensure your investment is generating real growth.",
    image: "/key_benefit/ROI.png",
  },
  {
    title: "KPI Optimization",
    content: "We continuously refine your campaigns to improve results across all key performance indicators. Metrics like engagement, reach, cost-per-click, and conversion rates are optimized for maximum impact.",
    image: "/key_benefit/KPI.png",
  },
  {
    title: "Brand Reach",
    content: "We expand your brand visibility across social media, search engines, and digital platforms. Targeted advertising helps you reach the right audience at the right time.",
    image: "/key_benefit/brand.png",
  },
  {
    title: "Revenue Growth",
    content: "Our strategies focus on attracting high-quality leads that convert into paying customers. With strong targeting and optimized campaigns, your business generates increased sales and long-term revenue.",
    image: "/key_benefit/revenue.png",
  },
  {
    title: "Faster Results",
    content: "Our proven marketing frameworks deliver quick improvements in reach, leads, and engagement. Automated processes and optimized ad setups accelerate performance from day one.",
    image: "/key_benefit/fast.png",
  },
];

export const BenefitsSection = () => {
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
      '.benefit-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    gsap.utils.toArray('.benefit-row').forEach((row: any, i) => {
      gsap.fromTo(
        row,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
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
      className="w-full py-24 md:py-32 bg-[#05050a] flex items-center justify-center px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full font-kumbh">
        
        <div className="benefit-header text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Why Choose Our <span className="text-[#d3325c]">Web Development?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            We don't just build websites; we build business growth engines powered by data, optimized for performance, and designed to scale.
          </p>
        </div>

        <div className="flex flex-col gap-12 md:gap-24">
          {benefits.map((benefit, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index} 
                className={`benefit-row flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 md:gap-20`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2 flex justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#d3325c]/20 to-[#f5b546]/20 rounded-full blur-[80px] -z-10" />
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <Image 
                      src={benefit.image} 
                      alt={benefit.title} 
                      fill 
                      className="object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Text Side */}
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-[#d3325c] font-bold text-xl">
                      {index + 1}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="text-white/70 text-lg leading-relaxed">
                    {benefit.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
