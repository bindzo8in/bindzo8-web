'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const technologies = [
  "HTML5", "CSS3", "JavaScript", "TypeScript",
  "React", "Next.js", "Node.js", "Express",
  "MongoDB", "PostgreSQL", "REST APIs", "GraphQL",
  "Tailwind CSS", "Framer Motion", "GSAP", "Vercel"
];

export const TechStackSection = () => {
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
      '.tech-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    ).fromTo(
      '.tech-pill',
      { scale: 0.8, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(1.5)' },
      '-=0.4'
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#05050a] flex items-center justify-center px-6 overflow-hidden relative"
    >
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[400px] bg-gradient-to-r from-[#f5b546]/20 to-[#d3325c]/20 blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full font-kumbh text-center">
        
        <div className="tech-header mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Powered by <span className="text-[#d3325c]">Modern Tech</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            We utilize the latest frameworks and robust architectures to ensure your website is blazing fast, highly secure, and endlessly scalable.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {technologies.map((tech, index) => (
            <div 
              key={index} 
              className="tech-pill px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-[#d3325c] hover:bg-white/10 text-white/90 hover:text-white hover:shadow-[0_0_20px_rgba(211,50,92,0.3)] transition-all duration-300 cursor-default"
            >
              <span className="font-medium tracking-wide">{tech}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
