'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, ShoppingCart, CalendarCheck, Image as ImageIcon, Rocket, Newspaper } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  { title: "Business Websites", icon: Briefcase, desc: "Professional digital storefronts that establish credibility and drive B2B/B2C leads." },
  { title: "E-commerce Platforms", icon: ShoppingCart, desc: "Secure, high-converting online stores engineered for maximum sales and easy management." },
  { title: "Booking Systems", icon: CalendarCheck, desc: "Seamless appointment and reservation platforms for service-based businesses." },
  { title: "Portfolio Sites", icon: ImageIcon, desc: "Stunning visual showcases designed to highlight your creative work and attract premium clients." },
  { title: "Landing Pages", icon: Rocket, desc: "Hyper-focused, fast-loading pages optimized for specific marketing campaigns and high conversion rates." },
  { title: "Blogs & News Portals", icon: Newspaper, desc: "Content-rich platforms with intuitive CMS for easy publishing and audience engagement." },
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
      className="w-full py-24 md:py-32 bg-black flex items-center justify-center px-6"
    >
      <div className="max-w-7xl mx-auto w-full font-kumbh">
        
        <div className="service-header text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Digital Solutions for <span className="text-[#d3325c]">Every Need</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            From simple landing pages to complex e-commerce ecosystems, we engineer solutions tailored precisely to your business objectives.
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
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-[#d3325c]/10 to-transparent transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-[#d3325c] group-hover:scale-110 group-hover:bg-[#d3325c] group-hover:text-white transition-all duration-500">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#d3325c] transition-colors duration-300">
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
