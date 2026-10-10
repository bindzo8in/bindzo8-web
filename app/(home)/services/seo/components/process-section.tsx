'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Map, Code, Edit3, Share2, LineChart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const processSteps = [
  {
    title: "Discovery & Auditing",
    icon: Search,
    items: [
      "Comprehensive website health audit",
      "In-depth keyword & intent research",
      "Competitor gap analysis",
      "Historical traffic & penalty check",
    ],
  },
  {
    title: "Strategy & Planning",
    icon: Map,
    items: [
      "Custom content strategy creation",
      "Technical SEO roadmap formulation",
      "Link building strategy design",
      "KPI & milestone definition",
    ],
  },
  {
    title: "Technical & On-Page",
    icon: Code,
    items: [
      "Site speed & Core Web Vitals optimization",
      "URL structuring & internal linking",
      "Title, meta, & header tag optimization",
      "Advanced schema markup implementation",
    ],
  },
  {
    title: "Content Optimization",
    icon: Edit3,
    items: [
      "SEO-friendly blog & pillar page creation",
      "Strategic keyword & LSI integration",
      "E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) alignment",
      "Content pruning & updating",
    ],
  },
  {
    title: "Off-Page & Authority",
    icon: Share2,
    items: [
      "High-authority white-hat link building",
      "Local citation & directory management",
      "Targeted guest posting & outreach",
      "Digital PR & brand mentions",
    ],
  },
  {
    title: "Monitoring & Reporting",
    icon: LineChart,
    items: [
      "Real-time keyword rank tracking",
      "Organic traffic & behavior analysis",
      "Conversion & goal tracking setup",
      "Transparent monthly performance reports",
    ],
  },
];

export const ProcessSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.process-step');
    
    cards.forEach((card: any, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        }
      );
    });

    gsap.fromTo(
      '.process-line',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-wrapper',
          start: 'top 50%',
          end: 'bottom 50%',
          scrub: 1,
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#05050a] px-6 relative"
    >
      <div className="max-w-5xl mx-auto w-full font-kumbh relative z-10">
        
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Our Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">SEO Process</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            A systematic, data-driven methodology designed to rank your website, build authority, and drive sustainable growth.
          </p>
        </div>

        <div className="process-wrapper relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2" />
          <div className="process-line absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E7325C] to-[#EF8030] -translate-x-1/2 origin-top" />

          <div className="flex flex-col gap-12 md:gap-24">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index} 
                  className={`process-step relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Icon / Node */}
                  <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 w-14 h-14 rounded-full bg-[#05050a] border-2 border-[#E7325C] flex items-center justify-center z-10 text-[#E7325C]">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Content */}
                  <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${
                    isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'
                  }`}>
                    <div className="bg-white/[0.02] border border-white/10 p-8 rounded-2xl hover:bg-white/[0.04] transition-colors duration-300">
                      <div className="text-[#E7325C] font-bold text-lg mb-2">Phase {index + 1}</div>
                      <h3 className="text-2xl font-bold text-white mb-6">{step.title}</h3>
                      <ul className={`space-y-3 text-white/70 ${isEven ? 'md:items-end' : ''} flex flex-col`}>
                        {step.items.map((item, i) => (
                          <li key={i} className={`flex items-start gap-3 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E7325C] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
