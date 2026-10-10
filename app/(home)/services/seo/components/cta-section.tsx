'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, TrendingUp, Users, ArrowRight, MessageCircle, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const CTASection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      }
    });

    // Scene 1 - Background & Typography
    tl.fromTo('.cta-bg-text', 
      { opacity: 0, scale: 0.9, y: 50 },
      { opacity: 0.05, scale: 1, y: 0, duration: 1.5, ease: 'power3.out' }
    )
    .fromTo('.cta-analytics-line', 
      { strokeDashoffset: 1000 },
      { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' },
      '-=1'
    );

    // Scene 2 - Character Reveal
    tl.fromTo('.cta-character',
      { y: 100, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
      '-=1.2'
    );

    // Continuous floating animation
    gsap.to('.cta-character-inner', {
      y: -15,
      duration: 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 0.5
    });

    // Scene 3 - Search Discovery & Content
    tl.fromTo('.cta-eyebrow',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }
    )
    .fromTo('.cta-headline .word',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(1.7)' },
      '-=0.2'
    )
    .fromTo('.cta-subhead',
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      '-=0.4'
    );

    // Search bar animation
    tl.fromTo('.cta-search-bar',
      { opacity: 0, scale: 0.9, width: '0%' },
      { opacity: 1, scale: 1, width: '100%', duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    );

    // Typewriter effect for search query
    const searchChars = gsap.utils.toArray('.search-char');
    tl.fromTo(searchChars,
      { opacity: 0 },
      { opacity: 1, duration: 0.05, stagger: 0.05 },
      '+=0.2'
    );

    // Scene 4 - Benefits
    tl.fromTo('.cta-benefit',
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
      '-=0.2'
    );

    // Scene 5 - CTA Button
    tl.fromTo('.cta-button-wrapper',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.5)' },
      '-=0.2'
    );

    // Parallax on character
    gsap.to('.cta-character', {
      y: 50,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

  }, { scope: containerRef });

  const searchQuery = "Top SEO Agency".split('');

  return (
    <section 
      ref={containerRef} 
      className="relative w-full py-24 md:py-32 bg-[#05050a] overflow-hidden border-t border-white/5"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]" />
      </div>
      <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-[600px] h-[600px] bg-[#E7325C]/10 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/2 right-[20%] -translate-y-1/2 w-[400px] h-[400px] bg-[#EF8030]/10 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Analytics SVG Background */}
      <svg className="absolute left-0 bottom-0 w-full h-[50%] z-0 opacity-20 pointer-events-none" viewBox="0 0 1000 300" preserveAspectRatio="none">
        <path 
          className="cta-analytics-line" 
          d="M0,250 C150,250 200,150 350,180 C500,210 550,50 700,80 C850,110 950,20 1000,20" 
          fill="none" 
          stroke="url(#gradient)" 
          strokeWidth="2"
          strokeDasharray="1000"
          strokeDashoffset="1000"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E7325C" stopOpacity="0" />
            <stop offset="50%" stopColor="#E7325C" stopOpacity="1" />
            <stop offset="100%" stopColor="#EF8030" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto w-full px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        
        {/* Left: Character & Visuals */}
        <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center">
          {/* Oversized Background Typography */}
          <div className="absolute inset-0 flex flex-col items-center justify-center font-kumbh z-0 select-none pointer-events-none overflow-hidden">
            <h2 className="cta-bg-text text-[120px] sm:text-[160px] lg:text-[200px] font-black leading-none text-white opacity-5 tracking-tighter whitespace-nowrap">
              SMARTER
            </h2>
            <h3 className="cta-bg-text text-[40px] sm:text-[60px] font-bold text-white opacity-5 tracking-widest mt-[-20px]">
              AND GO DIGITAL
            </h3>
          </div>

          {/* Greek God Image */}
          <div className="cta-character absolute inset-0 z-10 flex items-end lg:items-center justify-center pointer-events-none">
            <div className="cta-character-inner relative w-[80%] h-[90%] md:w-[70%] md:h-[100%]">
              <div className="absolute inset-0 bg-[#E7325C]/20 blur-[60px] rounded-full mix-blend-screen scale-75" />
              <Image 
                src="/marble-god-seo.webp" 
                alt="Digital SEO God" 
                fill 
                className="object-contain drop-shadow-[0_0_30px_rgba(231,50,92,0.3)]"
                priority
              />
              {/* Fade layer to blend sharp bottom edge */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#05050a] to-transparent z-20" />
            </div>
          </div>
        </div>

        {/* Right: Content & CTA */}
        <div className="w-full lg:w-1/2 flex flex-col font-kumbh relative z-20">
          
          <div className="cta-eyebrow inline-flex items-center gap-2 mb-6 text-[#E7325C] font-bold tracking-[0.2em] text-sm uppercase">
            <BarChart3 className="w-4 h-4" />
            <span>Search Visibility. Real Growth.</span>
          </div>

          <h2 className="cta-headline text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.1] tracking-tight flex flex-wrap gap-[0.3em]">
            <span className="word">LET</span>
            <span className="word font-black bg-clip-text text-transparent bg-gradient-to-r from-[#4285F4] via-[#DB4437] to-[#F4B400]">GOOGLE</span>
            <span className="word">FIND</span>
            <span className="word">YOU.</span>
          </h2>

          <p className="cta-subhead text-xl text-white/70 mb-10 max-w-lg">
            Turn search visibility into real business growth. Outrank competitors and capture high-intent traffic instantly.
          </p>

          {/* Animated Search Bar */}
          <div className="cta-search-bar w-full max-w-md h-16 rounded-full bg-white/5 border border-white/10 flex items-center px-6 mb-10 shadow-[0_0_30px_rgba(255,255,255,0.03)] backdrop-blur-md relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
            <Search className="w-6 h-6 text-white/50 mr-4 shrink-0" />
            <div className="flex text-lg font-medium text-white/90">
              {searchQuery.map((char, i) => (
                <span key={i} className="search-char opacity-0">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
              <span className="w-0.5 h-6 bg-[#E7325C] ml-1 animate-pulse" />
            </div>
          </div>

          {/* Benefit Indicators */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            {[
              { icon: TrendingUp, text: "Higher Rankings" },
              { icon: Users, text: "More Organic Traffic" },
              { icon: BarChart3, text: "Qualified Leads" }
            ].map((benefit, idx) => (
              <div key={idx} className="cta-benefit flex items-center gap-3 bg-white/5 border border-white/5 px-4 py-3 rounded-xl backdrop-blur-sm">
                <benefit.icon className="w-5 h-5 text-[#E7325C]" />
                <span className="text-white/80 font-medium text-sm">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="cta-button-wrapper">
            <Link href="/contact" className="group relative inline-flex">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#E7325C] to-[#EF8030] rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500" />
              
              {/* Button Body */}
              <div className="relative flex items-center bg-[#070710] border border-white/10 rounded-full px-2 py-2 pr-8 transition-all duration-300 group-hover:-translate-y-1 group-active:translate-y-0 group-hover:border-[#E7325C]/50">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#E7325C] to-[#EF8030] flex items-center justify-center mr-6 shadow-inner">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex flex-col mr-8">
                  <span className="text-white font-bold text-lg leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
                    Talk To SEO Experts
                  </span>
                  <span className="text-white/50 text-sm">
                    Get Your Free SEO Consultation
                  </span>
                </div>

                <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-2 transition-all duration-300" />
              </div>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};
