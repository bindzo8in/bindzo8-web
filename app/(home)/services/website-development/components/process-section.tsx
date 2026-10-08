'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const processSteps = [
  {
    title: "1. User & Market Research",
    items: [
      "Analyze target audience behavior",
      "Understand customer pain points",
      "Study competitor digital presence",
      "Identify UX gaps & opportunities",
    ],
  },
  {
    title: "2. Designing & Prototyping",
    items: [
      "Wireframing & user journeys",
      "UI/UX visual mockups",
      "Interactive prototypes",
      "Design system creation",
    ],
  },
  {
    title: "3. Development",
    items: [
      "Front-end & Back-end coding",
      "Database architecture setup",
      "CMS & API integrations",
      "Performance optimization",
    ],
  },
  {
    title: "4. Testing",
    items: [
      "Cross-browser & device testing",
      "Security & vulnerability checks",
      "Performance & speed audits",
      "QA & user acceptance testing",
    ],
  },
  {
    title: "5. Deployment",
    items: [
      "Server configuration & hosting",
      "Domain & SSL setup",
      "Final pre-launch checklist",
      "Going live",
    ],
  },
  {
    title: "6. Handover & Support",
    items: [
      "Client dashboard training",
      "Post-launch monitoring",
      "Ongoing maintenance",
      "Future scaling consultation",
    ],
  },
];

export const ProcessSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    tl.fromTo(
      '.process-header',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    gsap.fromTo(
      '.process-line',
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          end: 'bottom 80%',
          scrub: 1,
        },
      }
    );

    gsap.utils.toArray('.process-step').forEach((step: any, i) => {
      gsap.fromTo(
        step,
        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            once: true,
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 md:py-32 bg-black flex items-center justify-center px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full font-kumbh">
        
        <div className="process-header text-center mb-20 md:mb-28">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Our Development <span className="text-[#d3325c]">Process</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            A structured, transparent, and agile approach to bringing your digital vision to life.
          </p>
        </div>

        <div ref={timelineRef} className="relative w-full">
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2">
            <div className="process-line w-full h-full bg-gradient-to-b from-[#d3325c] to-[#f5b546] origin-top" />
          </div>

          <div className="flex flex-col gap-12 md:gap-0">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`process-step relative flex flex-col md:flex-row items-center w-full ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  } md:h-64`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#05050a] border-4 border-[#d3325c] z-10" />

                  {/* Content Box */}
                  <div className={`w-full md:w-[45%] ${isEven ? 'md:pr-12 lg:pr-20 md:text-right' : 'md:pl-12 lg:pl-20 md:text-left'} text-left`}>
                    <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#d3325c]/50 transition-colors duration-300">
                      <h3 className="text-xl md:text-2xl font-bold text-[#d3325c] mb-4">
                        {step.title}
                      </h3>
                      <ul className={`space-y-3 ${isEven ? 'md:flex md:flex-col md:items-end' : ''}`}>
                        {step.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/70">
                            {isEven && <span className="hidden md:block" />}
                            <span className="md:hidden mt-1.5 w-1.5 h-1.5 rounded-full bg-[#d3325c] shrink-0" />
                            {!isEven && <span className="hidden md:block mt-1.5 w-1.5 h-1.5 rounded-full bg-[#d3325c] shrink-0" />}
                            {isEven && <span className="hidden md:block mt-1.5 w-1.5 h-1.5 rounded-full bg-[#d3325c] shrink-0 order-last" />}
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
