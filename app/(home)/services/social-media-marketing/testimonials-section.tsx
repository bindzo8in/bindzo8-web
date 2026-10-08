'use client'
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: `"They understood our vision, challenged our thinking and turned a complicated idea into a digital product that feels remarkably simple."`,
      name: "Arun Kumar",
      role: "Founder & CEO",
      rating: 5,
    },
    {
      quote: `"What impressed us most was the thinking behind the work. Every design decision had a purpose and the final result genuinely moved the business forward."`,
      name: "Priya Sharma",
      role: "Marketing Director",
      rating: 5,
    }
  ];

  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".test-text", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
    );

    tl.fromTo(".test-card", 
      { scale: 0.95, y: 30, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: "power2.out" },
      "-=0.4"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-black py-24 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="test-text text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">WHAT OUR CLIENTS SAY</p>
            <h2 className="test-text text-4xl md:text-5xl font-bold leading-tight mb-6">Brands Love <br/> Working With Us</h2>
            <p className="test-text text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Don't just take our word for it — here's what our clients have to say.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            <div className="test-text flex justify-end gap-4 mb-8">
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((test, idx) => (
                <div key={idx} className="test-card bg-[#111111] border border-white/5 p-8 rounded-2xl flex flex-col justify-between">
                  <p className="text-lg text-gray-300 font-medium italic mb-8 leading-relaxed">
                    {test.quote}
                  </p>
                  <div className="flex justify-between items-end mt-auto">
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="font-bold text-sm">{test.name}</h4>
                        <p className="text-xs text-gray-500">{test.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#f97316] text-[#f97316]" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
