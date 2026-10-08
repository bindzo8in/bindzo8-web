'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const faqs = [
  {
    question: "How long does it take to develop a custom website?",
    answer: "The timeline depends on the complexity and scope of the project. A standard business website usually takes 3 to 6 weeks, while complex e-commerce platforms or custom web applications can take 8 to 12 weeks from initial research to final launch."
  },
  {
    question: "Will my website be mobile-friendly and responsive?",
    answer: "Absolutely. We employ a mobile-first approach. Every website we build is rigorously tested across all devices—from smartphones and tablets to large desktop monitors—to ensure a flawless user experience everywhere."
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer: "Yes, we offer comprehensive ongoing support packages. We handle security updates, performance monitoring, regular backups, and minor content updates so you can focus on running your business."
  },
  {
    question: "Will I be able to update the content myself?",
    answer: "Yes. We integrate powerful, user-friendly Content Management Systems (CMS) tailored to your needs, empowering you and your team to easily update text, images, and blog posts without touching a single line of code."
  }
];

export const FAQSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    tl.fromTo(
      '.faq-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    ).fromTo(
      '.faq-item',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
      '-=0.4'
    );
  }, { scope: containerRef });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-[#05050a] flex items-center justify-center px-6"
    >
      <div className="max-w-4xl mx-auto w-full font-kumbh">
        
        <div className="faq-header text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked <span className="text-[#d3325c]">Questions</span>
          </h2>
          <p className="text-white/60 text-lg">
            Everything you need to know about our web development services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item rounded-2xl border transition-all duration-300 ${isOpen ? 'border-[#d3325c]/50 bg-white/[0.05]' : 'border-white/10 bg-transparent hover:border-white/20'}`}
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none group"
                >
                  <span className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-[#d3325c]' : 'text-white group-hover:text-white/80'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-[#d3325c] text-white' : 'bg-white/5 text-white/50 group-hover:bg-white/10 group-hover:text-white'}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="px-6 md:px-8 pb-6 md:pb-8 text-white/70 leading-relaxed text-lg">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
