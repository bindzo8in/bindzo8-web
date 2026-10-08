'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const CTASection = () => {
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
      '.cta-card',
      { y: 60, opacity: 0, rotationX: -10 },
      { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: 'power3.out', transformPerspective: 1000 }
    );

    tl.fromTo(
      '.cta-text',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      '-=0.6'
    );

    tl.fromTo(
      '.cta-macbook',
      { y: 50, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out' },
      '-=0.6'
    );

    tl.fromTo(
      '.cta-tablet',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.8'
    );

    tl.fromTo(
      '.cta-phone',
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-16 md:py-24 bg-[#a01633] flex items-center justify-center px-4 sm:px-6 md:px-12 relative overflow-x-clip min-h-screen md:min-h-0"
    >
      {/* Background Ghost Text */}
      <div className="absolute inset-0 flex flex-col justify-center overflow-hidden pointer-events-none select-none z-0 opacity-[0.07]">
        <span className="text-[30vw] font-black tracking-tighter leading-[0.8] text-black ml-[-5%]">WEBSITES</span>
        <span className="text-[30vw] font-black tracking-tighter leading-[0.8] text-black ml-[-5%]">WEBSITES</span>
        <span className="text-[30vw] font-black tracking-tighter leading-[0.8] text-black ml-[-5%]">WEBSITES</span>
      </div>

      <div className="cta-card w-full max-w-6xl mx-auto relative z-10 bg-[#f4f1ea] rounded-[24px] md:rounded-[40px] p-4 md:p-6 shadow-2xl flex flex-col">
        
        {/* Top UI Bar */}
        <div className="flex justify-between items-center mb-4 md:mb-6 px-4 pt-2">
          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#d3325c]" />
          <div className="flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-black/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-black/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-black/70" />
          </div>
        </div>

        {/* Inner Red Card */}
        <div className="relative bg-[#bd1a3d] rounded-[20px] md:rounded-[32px] w-full p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center gap-12 md:gap-8 overflow-visible">
          
          {/* Left Text Layer */}
          <div className="relative z-20 w-full md:w-[45%] lg:w-[45%] flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="cta-text text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-[#f4f1ea] uppercase leading-[0.9] tracking-tighter mb-6 lg:mb-8">
              If they can't <br className="hidden lg:block"/> find you online,<br className="hidden lg:block"/> they'll find <br className="hidden lg:block"/> someone else.
            </h2>
            <p className="cta-text text-[#f4f1ea]/90 text-base md:text-lg lg:text-xl font-medium max-w-sm mb-8 lg:mb-10 leading-snug">
              A high-converting website builds trust, attracts leads, and sells while you sleep.
            </p>
            <div className="cta-text">
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-[#f4f1ea] text-[#bd1a3d] hover:bg-white rounded-full font-bold uppercase tracking-wider text-sm lg:text-base transition-transform duration-300 hover:scale-105 shadow-xl"
              >
                Let's Talk
              </Link>
            </div>
          </div>

          {/* Right Floating Devices Cluster */}
          <div className="relative z-30 w-full md:w-[55%] lg:w-[55%] flex items-center justify-center">
            {/* Cluster Wrapper - Pops out the bottom slightly */}
            <div className="relative w-full max-w-125 lg:max-w-150 aspect-square md:aspect-auto md:h-87.5 lg:h-112.5 md:-mb-16 lg:-mb-24 flex items-center justify-center">
              
              {/* Desktop (Layer 1 - Back Center) */}
              <div className="cta-macbook absolute left-1/2 -translate-x-1/2 top-[5%] w-[90%] md:w-[85%] lg:w-[95%] z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] pointer-events-none">
                <Image 
                  src="/images/services/web-dev/macbook-mockup.webp" 
                  alt="MacBook Mockup"
                  width={900}
                  height={600}
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Tablet (Layer 2 - Left Side) */}
              <div className="cta-tablet absolute left-[-5%] md:left-[-10%] bottom-[0%] md:bottom-[5%] w-[45%] md:w-[45%] lg:w-[48%] z-20 drop-shadow-[0_25px_30px_rgba(0,0,0,0.6)] pointer-events-none">
                <Image 
                  src="/images/services/web-dev/tablet-mockup.webp" 
                  alt="Tablet Mockup"
                  width={600}
                  height={800}
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Phone (Layer 3 - Right Side) */}
              <div className="cta-phone absolute right-[5%] md:right-[-5%] bottom-[-5%] md:bottom-[0%] w-[25%] md:w-[25%] lg:w-[28%] z-30 drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)] pointer-events-none">
                <Image 
                  src="/images/services/web-dev/phone-mockup.webp" 
                  alt="iPhone Mockup"
                  width={400}
                  height={800}
                  className="w-full h-auto object-contain"
                />
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Social Action Bar */}
        <div className="flex justify-between items-center mt-8 md:mt-12 lg:mt-16 px-6 md:px-10 pb-4 relative z-50">
          <div className="flex gap-6 md:gap-8 text-black/80">
            <Heart className="w-7 h-7 md:w-9 md:h-9 hover:fill-[#d3325c] hover:text-[#d3325c] cursor-pointer transition-colors" />
            <MessageCircle className="w-7 h-7 md:w-9 md:h-9 hover:text-black cursor-pointer transition-colors" />
            <Send className="w-7 h-7 md:w-9 md:h-9 hover:text-black cursor-pointer transition-colors" />
          </div>
          <Bookmark className="w-7 h-7 md:w-9 md:h-9 hover:fill-black hover:text-black cursor-pointer transition-colors" />
        </div>
        
      </div>
    </section>
  );
};
