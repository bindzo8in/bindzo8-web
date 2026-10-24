"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Smartphone, Code, Zap } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function NewHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1280px)", () => {
      const tl = gsap.timeline();
      
      // Initial entrance with blur
      tl.from(contentRef.current!.children, { 
        y: 80, 
        opacity: 0, 
        filter: "blur(10px)",
        duration: 1.2, 
        stagger: 0.15, 
        ease: "expo.out" 
      })
      .from(imageWrapperRef.current, { 
        y: 150, 
        opacity: 0, 
        scale: 0.8, 
        rotation: 5,
        filter: "blur(20px)",
        duration: 1.5, 
        ease: "expo.out" 
      }, "-=1")
      .from([card1Ref.current, card2Ref.current], {
        scale: 0.5, 
        opacity: 0, 
        y: 80, 
        rotation: -10,
        duration: 1.2, 
        stagger: 0.2, 
        ease: "back.out(2)"
      }, "-=1.2");
      
      // Floating infinite animation for the main image
      gsap.to(imageWrapperRef.current, {
        y: "-=20",
        duration: 2.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });

      // Scroll parallax
      gsap.to(imageWrapperRef.current, {
        y: 100,
        rotation: -2,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(card1Ref.current, {
        y: -120,
        rotation: 5,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        }
      });

      gsap.to(card2Ref.current, {
        y: -180,
        rotation: -5,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        }
      });
    });

    mm.add("(max-width: 1279px)", () => {
      gsap.from([contentRef.current!.children, imageWrapperRef.current], {
        y: 40, 
        opacity: 0, 
        filter: "blur(10px)",
        duration: 1, 
        stagger: 0.1, 
        ease: "power3.out"
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-[95vh] flex flex-col items-center justify-center pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Abstract Background Gradients */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#d3325c]/10 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#d3325c]/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />
      
      <div className="container mx-auto px-6 xl:px-12 relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-8 items-center">
        
        {/* Left Content */}
        <div ref={contentRef} className="col-span-1 xl:col-span-6 flex flex-col gap-8 text-center xl:text-left z-20 mt-8 xl:mt-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 w-fit mx-auto xl:mx-0 backdrop-blur-md">
            <Smartphone className="w-4 h-4 text-[#d3325c]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#d3325c]">Mobile App Development</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tight text-white text-balance leading-[1.05]">
            Turn Ideas Into <br className="hidden xl:block" />
            <span className="text-white/50">Experiences.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto xl:mx-0 leading-relaxed font-medium">
            We design and develop mobile applications that combine intuitive experiences, reliable functionality, and thoughtful technology to help businesses grow.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 justify-center xl:justify-start">
            <Link href="/contact" className="group inline-flex items-center justify-center rounded-full bg-[#d3325c] text-white px-8 py-4 text-base font-bold transition-all hover:bg-[#d3325c]/90 w-full sm:w-auto shadow-lg hover:shadow-[#d3325c]/20 hover:-translate-y-1">
              Discuss Your App
            </Link>
            <Link href="/portfolio" className="group inline-flex items-center justify-center rounded-full border-2 border-white/10 bg-[#05050a]/50 backdrop-blur-sm px-8 py-4 text-base font-bold transition-all hover:border-[#d3325c] hover:bg-white/10 w-full sm:w-auto">
              Explore Our Work <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Visuals */}
        <div className="col-span-1 xl:col-span-6 relative w-full h-[60vh] xl:h-[80vh] flex items-center justify-center mt-12 xl:mt-0">
          <div ref={imageWrapperRef} className="relative w-full max-w-[450px] xl:max-w-[550px] aspect-[4/5] z-10">
             <Image 
                src="/mobile-app-development-hero.webp" 
                alt="Smartphone App Mockup"
                fill
                priority
                className="object-contain drop-shadow-2xl"
             />
             <div
               aria-hidden="true"
               className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[28%] bg-gradient-to-b from-transparent via-[#05050a]/80 to-[#05050a]"
             />
          </div>

          {/* Floating UI Card 1 */}
          <div ref={card1Ref} className="hidden xl:flex absolute top-[15%] -left-[10%] z-20 bg-[#05050a]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl flex-col gap-3 w-64">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d3325c]/20 flex items-center justify-center">
                <Code className="w-5 h-5 text-[#d3325c]" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Native Performance</div>
                <div className="text-xs text-white/50">iOS & Android</div>
              </div>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="w-[85%] h-full bg-[#d3325c] rounded-full"></div>
            </div>
          </div>

          {/* Floating UI Card 2 */}
          <div ref={card2Ref} className="hidden xl:flex absolute bottom-[20%] -right-[5%] z-20 bg-[#05050a]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl flex-col gap-3 w-56">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d3325c]/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#d3325c]" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Lightning Fast</div>
                <div className="text-xs text-white/50">Optimized load</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
