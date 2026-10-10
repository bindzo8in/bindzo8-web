'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, ShieldCheck, Target, BadgeDollarSign } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const benefits = [
  {
    title: "Long-Term, Compound ROI",
    icon: TrendingUp,
    desc: "Unlike paid ads that stop working the moment you stop paying, SEO builds permanent digital assets. Once you rank, the traffic continues to flow, providing a compounding return on investment.",
  },
  {
    title: "Instant Authority & Trust",
    icon: ShieldCheck,
    desc: "Users trust Google. Ranking on the first page signals to potential customers that you are an industry leader, immediately increasing brand credibility and trust before they even click.",
  },
  {
    title: "High-Intent, Quality Traffic",
    icon: Target,
    desc: "SEO captures users exactly when they are searching for a solution. Because the intent is already there, organic traffic consistently converts at a much higher rate than interruptive marketing.",
  },
  {
    title: "Sustainable Revenue Growth",
    icon: BadgeDollarSign,
    desc: "By dominating search results for your most valuable keywords, we create a predictable, scalable pipeline of qualified leads that directly fuels bottom-line revenue growth.",
  },
];

export const BenefitsSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // We can use a simple stagger for the cards as they come into view
    gsap.fromTo(
      '.benefit-card',
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#0a0a0f] px-6 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto w-full font-kumbh flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Sticky Left Column */}
        <div className="lg:w-1/3 relative" ref={leftRef}>
          <div className="sticky top-32">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Why Invest in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">SEO?</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Search Engine Optimization isn't just a marketing channel—it's a foundational business asset that provides unmatched scalability and profitability.
            </p>
            <div className="h-[1px] w-full bg-gradient-to-r from-[#E7325C]/50 to-transparent" />
          </div>
        </div>

        {/* Scrolling Right Column */}
        <div className="lg:w-2/3 flex flex-col gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index} 
                className="benefit-card flex flex-col sm:flex-row gap-6 p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors duration-300"
              >
                <div className="shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-[#E7325C]/10 text-[#E7325C] flex items-center justify-center border border-[#E7325C]/20">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed text-lg">
                    {benefit.desc}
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
