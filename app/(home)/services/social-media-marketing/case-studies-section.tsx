'use client'
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const CaseStudiesSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".case-study-text", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
    );

    tl.fromTo(".case-study-card", 
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" },
      "-=0.6"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-black py-24 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4">
            <p className="case-study-text text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">CASE STUDIES</p>
            <h2 className="case-study-text text-4xl md:text-5xl font-bold leading-tight mb-6">Real Strategies. <br/> Real Results.</h2>
            <p className="case-study-text text-gray-400 text-sm leading-relaxed mb-8">
              See how we&apos;ve helped brands across industries achieve exceptional growth.
            </p>
            <div className="case-study-text">
              <Button className="bg-transparent border border-white/20 text-white lg:hover:bg-white lg:hover:text-black active:bg-white active:text-black rounded-full px-6 py-6 transition-all">
                View All Case Studies <ArrowUpRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="case-study-card relative rounded-3xl overflow-hidden group h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
              <div className="absolute inset-0 bg-[#1a1a1a]">
                <Image
                  src="/images/social-media-marketing/social-case-study-1.webp"
                  alt="Social media marketing case study featuring Sai Sai Coffee"
                  fill
                  className="object-cover opacity-50 lg:group-hover:scale-105 active:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between">
                <div className="text-gray-400 text-sm font-semibold">01</div>
                <div>
                  <h3 className="text-5xl font-bold mb-2">+320%</h3>
                  <p className="text-lg font-semibold mb-4">Follower Growth</p>
                  <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs backdrop-blur-md">Fashion Brand</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="case-study-card relative rounded-3xl overflow-hidden group h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
              <div className="absolute inset-0 bg-[#1a1a1a]">
                <Image
                  src="/images/social-media-marketing/social-case-study-2.webp"
                  alt="Social media marketing case study featuring Yassh Skin and Hair"
                  fill
                  className="object-cover opacity-50 lg:group-hover:scale-105 active:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between">
                <div className="text-gray-400 text-sm font-semibold flex justify-between items-center">
                  <span>02</span>
                  <ArrowUpRight className="w-5 h-5 text-gray-400 lg:group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-5xl font-bold mb-2">+2.4x</h3>
                  <p className="text-lg font-semibold mb-4">Engagement Rate</p>
                  <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs backdrop-blur-md">Local Business</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
