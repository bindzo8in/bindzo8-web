'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const PortfolioSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    tl.fromTo(
      '.portfolio-text',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
    );

    gsap.fromTo(
      imageRef.current,
      { y: 100, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%',
          once: true,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#05050a] flex items-center justify-center px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full font-kumbh">
        
        <div className="portfolio-text text-center mb-16 md:mb-24">
          <p className="text-[#d3325c] font-bold tracking-widest uppercase mb-4 text-sm">Featured Project</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Bindzo8 <span className="text-white/40 font-light">CRM Dashboard</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h3 className="portfolio-text text-2xl font-bold text-white mb-6">
              A complete digital solution for business management.
            </h3>
            <p className="portfolio-text text-white/70 text-lg leading-relaxed mb-8">
              Bindzo8 CRM Dashboard is a comprehensive, high-performance platform designed to streamline operations and manage customer data efficiently. Built for scale, it features real-time analytics, secure user management, and intuitive workflows in a sleek, modern interface.
            </p>
            
            <div className="portfolio-text space-y-4 mb-10">
              {[
                "Real-time analytics and data visualization",
                "Intuitive and secure user management",
                "Scalable architecture for enterprise needs",
                "Fast, responsive dashboard experience",
                "Clean, modern UI/UX design"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d3325c] shrink-0" />
                  <span className="text-white/80">{feature}</span>
                </div>
              ))}
            </div>

            <div className="portfolio-text">
              <Link href="/portfolio" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-[#d3325c] border border-white/20 hover:border-[#d3325c] rounded-full text-white font-medium transition-all duration-300 group">
                View More Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Image Showcase */}
          <div className="order-1 lg:order-2" ref={imageRef}>
            <div className="relative w-full aspect-[16/10] lg:aspect-video rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 flex items-center justify-center p-4 md:p-6 lg:p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#d3325c]/20 blur-[100px] rounded-full" />
              
              <Image 
                src="/images/services/web-dev/bindzo8-crm-dashboard.webp" 
                alt="Bindzo8 CRM Dashboard Mockup" 
                fill
                className="object-contain relative z-20 drop-shadow-2xl hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
