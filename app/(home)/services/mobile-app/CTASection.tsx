"use client";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const phoneWrapperRef = useRef<HTMLDivElement>(null);
  const phoneInnerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });

      // 1. Ambient lighting appearance
      tl.from(glowRef.current, {
        opacity: 0,
        scale: 0.5,
        duration: 1.5,
        ease: "power2.out"
      })
      // 2. Content entrance with stagger
      .from(contentRef.current!.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      }, "-=1")
      // 3. Phone moves into 3D position
      .from(phoneWrapperRef.current, {
        x: -100,
        y: 100,
        opacity: 0,
        rotationY: 45,
        rotationX: 20,
        scale: 0.8,
        duration: 1.5,
        ease: "expo.out"
      }, "-=0.8")
      // 4. CTA button pop
      .from(buttonRef.current, {
        scale: 0.8,
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=1");

      // Continuous floating animation
      gsap.to(phoneInnerRef.current, {
        y: -15,
        rotationZ: 1,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });

      // Subtle scroll parallax for the phone
      gsap.to(phoneWrapperRef.current, {
        y: 60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });
    });

    mm.add("(max-width: 1023px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      tl.from(contentRef.current!.children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      })
      .from(phoneWrapperRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.4");
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 lg:py-40 bg-transparent relative">
      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-7xl">
        
        <div className="relative w-full flex flex-col lg:flex-row items-center mt-12 lg:mt-0">
          
          {/* Distinct Solid Background Card */}
          <div className="absolute top-0 bottom-0 right-0 left-0 lg:left-[8%] rounded-[3rem] bg-gradient-to-br from-[#d3325c] to-[#8c1737] shadow-[0_20px_80px_rgba(211,50,92,0.3)] overflow-hidden -z-10">
            {/* Subtle glow/pattern inside card */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-60" />
          </div>

          {/* 3D Visual Area (Breaking out of the card on the left) */}
          <div className="w-full lg:w-[45%] relative h-[50vh] lg:h-[70vh] flex justify-center items-center perspective-[2000px] z-10 order-1 lg:-my-12">
            
            {/* 3D Phone Wrapper */}
            <div 
              ref={phoneWrapperRef} 
              className="relative w-full max-w-[320px] lg:max-w-[420px] h-full"
              style={{ transform: "rotateY(25deg) rotateX(15deg) rotateZ(-5deg)", transformStyle: "preserve-3d" }}
            >
              <div ref={phoneInnerRef} className="w-full h-full relative drop-shadow-[20px_30px_60px_rgba(0,0,0,0.6)]">
                <Image 
                  src="/doctor_mattresses_mockup.webp"
                  alt="Doctor Mattresses Mobile App Mockup"
                  fill
                  className="object-contain lg:scale-[1.15] xl:scale-[1.25] lg:-translate-x-8"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content Area (On the Right inside the card) */}
          <div ref={contentRef} className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left z-20 order-2 p-8 md:p-12 lg:p-16 xl:p-20 lg:pl-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-8 backdrop-blur-sm border border-white/30">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Mobile App Development</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight mb-6 text-white text-balance leading-[1.05]">
              Your Next Big Idea <br className="hidden xl:block" />
              <span className="text-white/80">Deserves an App.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed font-medium">
              Let's turn your vision into a powerful mobile experience designed around your customers and business goals.
            </p>
            
            {/* Buttons Area */}
            <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8 w-full sm:w-auto">
              
              {/* 3D Primary Button (White on Red background) */}
              <div ref={buttonRef}>
                <Link href="/contact" className="group relative inline-flex outline-none">
                  {/* Layered shadow / base */}
                  <div className="absolute inset-0 bg-black/20 rounded-2xl translate-y-2 group-hover:translate-y-3 group-active:translate-y-0 transition-transform duration-300" />
                  
                  {/* Top Layer */}
                  <div className="relative flex items-center justify-center bg-white border border-white/50 text-[#d3325c] px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-lg group-hover:-translate-y-1 group-active:translate-y-0 transition-transform duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.15)] overflow-hidden">
                    {/* Subtle shine effect on hover */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#d3325c]/10 to-transparent group-hover:animate-[shimmer_1.5s_infinite] skew-x-12" />
                    
                    <span className="relative z-10">Let's Build Your App</span>
                    <ArrowRight className="relative z-10 ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                  </div>
                </Link>
              </div>

              {/* Secondary CTA */}
              <Link href="/services" className="group inline-flex items-center text-white hover:text-white/80 font-bold transition-colors">
                <span className="border-b border-transparent group-hover:border-white/50 pb-0.5 transition-colors">Explore Our Services</span>
              </Link>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
