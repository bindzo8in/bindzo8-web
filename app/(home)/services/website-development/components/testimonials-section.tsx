'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const testimonials = [
  {
    quote: "They understood our vision, challenged our thinking and turned a complicated idea into a digital product that feels remarkably simple.",
    name: "Arun Kumar",
    role: "Founder & CEO",
    rating: 5,
  },
  {
    quote: "What impressed us most was the thinking behind the work. Every design decision had a purpose and the final result genuinely moved the business forward.",
    name: "Priya Sharma",
    role: "Marketing Director",
    rating: 5,
  }
];

export const TestimonialsSection = () => {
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
      '.test-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    ).fromTo(
      '.test-card',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out' },
      '-=0.4'
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-black flex items-center justify-center px-6"
    >
      <div className="max-w-6xl mx-auto w-full font-kumbh">
        
        <div className="test-header text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Trusted by <span className="text-[#d3325c]">Visionaries</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            Hear from the brands and founders who have transformed their digital presence with our website development services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {testimonials.map((test, index) => (
            <div 
              key={index} 
              className="test-card relative p-10 md:p-12 rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 hover:border-white/20 transition-colors duration-300"
            >
              <Quote className="absolute top-10 right-10 w-16 h-16 text-white/5 rotate-180" />
              
              <div className="flex gap-1 mb-8">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#d3325c] text-[#d3325c]" />
                ))}
              </div>
              
              <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-10 relative z-10">
                &quot;{test.quote}&quot;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#d3325c] to-[#f5b546] flex items-center justify-center text-white font-bold text-lg">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">{test.name}</h4>
                  <p className="text-[#d3325c] text-sm font-medium">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
