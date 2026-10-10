'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Wrench, Link as LinkIcon, MapPin, PenTool, ShoppingCart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  { 
    title: "On-Page Optimization", 
    icon: FileText, 
    desc: "Optimizing content, meta tags, and headings to align perfectly with user intent and search engine algorithms." 
  },
  { 
    title: "Technical SEO", 
    icon: Wrench, 
    desc: "Fixing crawl errors, improving site speed, and implementing schema markup to ensure flawless indexing." 
  },
  { 
    title: "Off-Page SEO", 
    icon: LinkIcon, 
    desc: "Building high-quality backlinks and digital PR to increase your domain authority and industry trust." 
  },
  { 
    title: "Local SEO", 
    icon: MapPin, 
    desc: "Dominating local search results with Google Business Profile optimization and local citation building." 
  },
  { 
    title: "Content Strategy", 
    icon: PenTool, 
    desc: "Creating keyword-rich, E-E-A-T compliant content clusters that answer your audience's most pressing questions." 
  },
  { 
    title: "E-Commerce SEO", 
    icon: ShoppingCart, 
    desc: "Optimizing product pages and category architectures for higher rankings and better conversion rates." 
  },
];

export const ServicesSection = () => {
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
    '.service-header',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      ).fromTo(
    '.service-card',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
    '-=0.4'
      );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#05050a] flex items-center justify-center px-6 relative"
    >
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#E7325C]/10 blur-[120px] -translate-y-1/2 rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full font-kumbh relative z-10">
        
        <div className="service-header text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">SEO Services</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            We cover every pillar of modern SEO to ensure your website ranks higher, loads faster, and captures more organic market share.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="service-card group relative p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] transition-colors duration-500 overflow-hidden"
              >
                {/* Hover gradient background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-[#E7325C]/15 to-transparent transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-[#E7325C] group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-[#E7325C] group-hover:to-[#EF8030] group-hover:text-white transition-all duration-500">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#E7325C] transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                    {service.desc}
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
