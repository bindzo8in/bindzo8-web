"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Calendar } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

export const HeroSection = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  gsap.registerPlugin(useGSAP);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-text",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power4.out" }
    );

    tl.fromTo(
      ".megaphone-img",
      { opacity: 0, scale: 0.8, rotation: -10 },
      { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "back.out(1.7)" },
      "-=0.5"
    );

    gsap.to(".megaphone-img", {
      y: 20,
      rotation: 2,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    const icons = gsap.utils.toArray(".floating-icon");
    if (icons.length > 0) {
      tl.fromTo(
        icons,
        { opacity: 0, scale: 0, rotation: -45 },
        { 
          opacity: 1, 
          scale: 1, 
          rotation: 0, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: "back.out(1.5)" 
        },
        "-=0.5"
      );

      icons.forEach((icon, i) => {
        gsap.to(icon as HTMLElement, {
          y: i % 2 === 0 ? -30 : 30,
          x: i % 2 === 0 ? 15 : -15,
          rotation: i % 2 === 0 ? 15 : -15,
          duration: 3 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2
        });
      });
    }

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full min-h-[90vh] bg-black text-white flex items-center justify-center overflow-hidden pt-20 pb-20 lg:pb-0">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d9480f] opacity-20 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        
        {/* Mobile Heading */}
        <h1 className="hero-text text-4xl md:text-5xl font-bold leading-tight lg:hidden w-full text-left mt-8 order-1">
          Social Media <span className="text-[#f97316]">Marketing</span>
        </h1>

        {/* Text Content */}
        <div className="flex flex-col items-start gap-6 max-w-2xl order-3 lg:order-1 w-full">
          <h1 className="hero-text text-4xl md:text-5xl lg:text-7xl font-bold leading-tight hidden lg:block">
            Social Media <span className="text-[#f97316]">Marketing</span>
          </h1>
          
          <p className="hero-text text-xl text-gray-200 font-semibold max-w-lg mt-4 lg:mt-0">
            Transform your online presence with expert social media marketing. We craft engaging content, targeted campaigns, and data-driven strategies to boost your brand, drive real engagement, and deliver measurable business results.
          </p>
          
          <div className="hero-text flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 mt-2 w-full lg:w-auto">
            <Button asChild className="bg-white text-black lg:hover:bg-gray-200 active:scale-95 rounded-full px-8 py-6 text-base font-semibold transition-all w-full sm:w-auto">
              <Link href="/contact">
                Grow Your Business <ArrowUpRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="text-white lg:hover:text-[#f97316] lg:hover:bg-transparent active:scale-95 rounded-full px-4 sm:px-8 py-6 text-base font-semibold group transition-all w-full sm:w-auto justify-start sm:justify-center">
              <Link href="/contact">
                <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-3 lg:group-hover:bg-[#f97316]/20 transition-all shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                Book a Consultation
              </Link>
            </Button>
          </div>
        </div>

        {/* Media Content */}
        <div className="order-2 relative flex justify-center items-center h-[350px] sm:h-[500px] lg:h-[700px] w-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <Image 
              src="/social-media/megaphone.png" 
              alt="Megaphone" 
              width={600} 
              height={600} 
              className="megaphone-img object-contain drop-shadow-[0_0_80px_rgba(249,115,22,0.3)] z-10 max-w-full h-auto"
              priority
              unoptimized
            />
            <Image 
              src="/social-media/insta.webp" 
              alt="Instagram" 
              width={160} 
              height={160} 
              className="floating-icon absolute top-4 left-4 lg:top-10 lg:left-0 z-20 w-16 h-16 sm:w-20 sm:h-20 lg:w-32 lg:h-32 object-contain" 
            />
            <Image 
              src="/social-media/linkedin.webp" 
              alt="LinkedIn" 
              width={160} 
              height={160} 
              className="floating-icon absolute top-10 right-4 lg:top-20 lg:right-0 z-20 w-16 h-16 sm:w-20 sm:h-20 lg:w-32 lg:h-32 object-contain"
            />
            <Image 
              src="/social-media/ana.webp" 
              alt="Analytics" 
              width={160} 
              height={160} 
              className="floating-icon absolute bottom-10 right-10 lg:bottom-20 lg:right-20 z-20 w-20 h-20 sm:w-24 sm:h-24 lg:w-36 lg:h-36 object-contain"
            />
            <Image 
              src="/social-media/Neon Social Media Icon Tiles.webp" 
              alt="Tiles" 
              width={160} 
              height={160} 
              className="floating-icon absolute bottom-4 left-10 lg:bottom-10 lg:left-20 z-20 w-20 h-20 sm:w-24 sm:h-24 lg:w-36 lg:h-36 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};