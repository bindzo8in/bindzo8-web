'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const ResponsiveShowcaseSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const compositionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Only run complex animations if the user hasn't requested reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        }
      });

      // Text Entrance
      tl.fromTo('.showcase-text', 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.2 }
      );

      // Macbook Entrance
      tl.fromTo('.macbook-mockup',
        { opacity: 0, scale: 0.9, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power4.out' },
        '-=0.6'
      );

      // Tablet Entrance
      tl.fromTo('.tablet-mockup',
        { opacity: 0, x: -50, y: 30 },
        { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.7'
      );

      // Phone Entrance
      tl.fromTo('.phone-mockup',
        { opacity: 0, x: 50, y: 30 },
        { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );

      // Subtle Idle Floating Animation
      gsap.to('.tablet-mockup', {
        y: '+=15',
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1,
      });

      gsap.to('.phone-mockup', {
        y: '-=15',
        duration: 5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      });
      
      gsap.to('.macbook-mockup', {
        y: '+=8',
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 0.5,
      });
    } else {
      // Simple fade for reduced motion
      gsap.set(['.showcase-text', '.macbook-mockup', '.tablet-mockup', '.phone-mockup'], { opacity: 1 });
    }
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-20 md:py-32 bg-[#05050a] flex items-center justify-center px-4 sm:px-6 overflow-hidden relative"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#d3325c]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full font-kumbh grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* LEFT: Content */}
        <div className="flex flex-col z-10 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
          <p className="showcase-text text-[#d3325c] font-semibold tracking-wider text-sm md:text-base uppercase mb-4">
            Responsive By Design
          </p>
          <h2 className="showcase-text text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            One Website.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              Every Screen.
            </span>
          </h2>
          <p className="showcase-text text-white/60 text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0">
            From desktop to tablet to mobile, we create responsive websites that deliver a seamless, high-performance experience on every device.
          </p>
          <div className="showcase-text">
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#d3325c] text-white rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(211,50,92,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              Build Your Website
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* RIGHT: Device Composition */}
        <div 
          ref={compositionRef} 
          className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[600px] z-10 mt-10 lg:mt-0"
        >
          {/* MacBook (Back/Center) */}
          <div className="macbook-mockup absolute top-[5%] md:top-[8%] left-1/2 -translate-x-1/2 w-[90%] sm:w-[85%] lg:w-[95%] xl:w-[105%] z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <Image 
              src="/images/services/web-dev/macbook-mockup.webp" 
              alt="AKN Construction website displayed on a MacBook"
              width={1200}
              height={800}
              className="w-full h-auto object-contain filter contrast-105"
              priority
            />
          </div>

          {/* Tablet (Left/Mid) */}
          <div className="tablet-mockup absolute bottom-[5%] sm:bottom-[0%] lg:-bottom-[5%] left-[0%] sm:left-[5%] lg:-left-[10%] w-[40%] sm:w-[35%] lg:w-[45%] z-20 drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)]">
            <Image 
              src="/images/services/web-dev/tablet-mockup.webp" 
              alt="Website displayed on a Galaxy tablet"
              width={600}
              height={800}
              className="w-full h-auto object-contain filter contrast-105"
            />
          </div>

          {/* iPhone (Right/Front) */}
          <div className="phone-mockup absolute bottom-[-2%] sm:-bottom-[5%] lg:-bottom-[10%] right-[5%] sm:right-[10%] lg:-right-[5%] w-[25%] sm:w-[22%] lg:w-[28%] z-30 drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)]">
            <Image 
              src="/images/services/web-dev/phone-mockup.webp" 
              alt="Doctor Mattresses website displayed on an iPhone"
              width={400}
              height={800}
              className="w-full h-auto object-contain filter contrast-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
