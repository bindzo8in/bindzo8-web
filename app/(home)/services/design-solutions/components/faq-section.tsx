"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What design services do you offer?",
    answer: "Design Hub provides end-to-end creative solutions covering Logo Design & Brand Identity Systems, Retail Packaging & Label Dielines, Social Media Content Kits, Corporate Brochures & Catalogues, Performance Advertising Creatives, UI/UX Digital Product Interfaces, and Event/Marketing Collateral.",
  },
  {
    question: "Can I request a custom design package?",
    answer: "Absolutely. While many clients engage us for complete brand identities or end-to-end packaging series, we frequently structure bespoke creative scopes tailored to your exact roadmap, stage of growth, and required deliverables.",
  },
  {
    question: "What information should I provide before a project starts?",
    answer: "To get started effectively, share a summary of your business, target audience demographics, competitive landscape, core objectives, and any aesthetic references or moodboards you admire. If you have an existing brand book or guidelines, we will build directly upon those foundations.",
  },
  {
    question: "Can you design packaging and print-ready artwork?",
    answer: "Yes. All packaging projects are supplied with verified 300 DPI pre-press dielines, accurate bleed/trim margins, barcode placements, and precise CMYK or Pantone color separations ready for your manufacturer or printing partner.",
  },
  {
    question: "Can you adapt designs for multiple sizes and platforms?",
    answer: "Yes. Every identity and campaign asset is designed for responsive multi-format adaptation. We provide assets optimized for Instagram (1:1, 4:5, 9:16), LinkedIn, Google Display ad dimensions, outdoor billboards, and corporate stationery.",
  },
  {
    question: "How are revisions and approvals handled?",
    answer: "We structure projects in collaborative milestone sprints. At each stage (Discovery, Concept, Refinement), we gather structured feedback and iterate before advancing to final production, ensuring total alignment throughout the engagement.",
  },
  {
    question: "What file formats will be delivered?",
    answer: "You receive full, unrestricted ownership of all final deliverables. This includes native master vector files (Adobe Illustrator .AI, .EPS, .SVG), digital web assets (PNG, WebP, JPG), interactive digital documents (PDF), and developer-ready Figma design libraries.",
  },
  {
    question: "How do I request a quote or get started?",
    answer: "You can submit your project requirements using our multi-step enquiry form below or reach out via our contact page. Our creative director will review your brief within 24 hours and schedule an introductory consultation.",
  },
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".faq-header",
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );
  }, { scope: containerRef });

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={containerRef}
      id="faq"
      className="relative w-full py-24 md:py-32 bg-[#05050a] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#E7325C]/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="faq-header text-center mb-16 md:mb-20">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            EVERYTHING YOU NEED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              TO KNOW.
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Practical answers to common questions about our design process, deliverables, revision cycles, and production handoffs.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? "bg-white/[0.04] border-[#E7325C]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                    : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 select-none focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "bg-gradient-to-r from-[#E7325C] to-[#EF8030] text-white rotate-180"
                        : "bg-white/5 text-white/50 border border-white/10"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1 text-white/70 text-base leading-relaxed border-t border-white/5 font-light animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Question Action Footer */}
        <div className="mt-12 text-center text-sm text-white/60">
          <span>Have a specific question not listed here? </span>
          <a
            href="#enquiry"
            className="text-[#E7325C] hover:text-[#EF8030] font-bold underline underline-offset-4 ml-1 transition-colors"
          >
            Ask us directly in your enquiry
          </a>
        </div>

      </div>
    </section>
  );
};
