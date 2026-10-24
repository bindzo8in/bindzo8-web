"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Zap, Globe, Cpu } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ValueProposition() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".bento-card", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-transparent">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white">Engineered for <br/>Scale & Impact.</h2>
          <p className="text-lg md:text-xl text-white/70">
            We build digital ecosystems that deliver seamless experiences across all devices, prioritizing performance, security, and user engagement.
          </p>
        </div>
        
        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)] xl:auto-rows-[300px]">
          
          <div className="bento-card md:col-span-2 row-span-1 bg-white/5 rounded-[2rem] p-8 md:p-12 border border-white/10 flex flex-col justify-between hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Globe className="w-8 h-8 text-[#d3325c]" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Native & Cross-Platform</h3>
              <p className="text-white/70 text-lg max-w-md">High-performance applications tailored for iOS and Android, ensuring consistent experiences everywhere.</p>
            </div>
          </div>

          <div className="bento-card md:col-span-1 row-span-1 bg-[#d3325c] text-white rounded-[2rem] p-8 xl:p-12 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl xl:text-2xl font-bold mb-3">Uncompromising Performance</h3>
              <p className="text-white/80 text-base">Optimized architectures that load instantly and respond smoothly.</p>
            </div>
          </div>

          <div className="bento-card md:col-span-1 row-span-1 bg-white/5 rounded-[2rem] p-8 md:p-12 border border-white/10 flex flex-col justify-between hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-8 h-8 text-[#d3325c]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3 text-white">Enterprise Security</h3>
              <p className="text-white/70 text-base">Robust data protection built into the core of your app.</p>
            </div>
          </div>

          <div className="bento-card md:col-span-2 row-span-1 border border-white/10 rounded-[2rem] p-0 flex flex-col md:flex-row items-center justify-between relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent -z-10" />
            
            <div className="flex-1 p-8 xl:p-12 z-10 w-full">
              <div className="w-16 h-16 rounded-2xl bg-[#d3325c]/20 flex items-center justify-center mb-6 xl:mb-12 group-hover:-translate-y-2 transition-transform">
                <Cpu className="w-8 h-8 text-[#d3325c]" />
              </div>
              <h3 className="text-2xl xl:text-3xl font-bold mb-3 text-white">Future-Proof Architecture</h3>
              <p className="text-white/70 text-base xl:text-lg">Scalable codebases built on modern technology stacks that adapt as your business grows.</p>
            </div>
            
            {/* Image Section */}
            <div className="relative w-full md:w-1/2 h-64 md:h-full min-h-[250px]">
               <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#05050a] z-10 hidden md:block" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#05050a] to-transparent z-10 md:hidden" />
               <img 
                 src="/screen.png" 
                 alt="App Architecture" 
                 className="absolute inset-0 w-full h-full object-cover object-left-top opacity-80 group-hover:scale-105 transition-transform duration-700"
               />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
