'use client'
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle, Code, PenTool, Rocket, Search, ShieldCheck } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const ProcessSection = () => {
  const steps = [
    {
      num: "1",
      title: "User & Market Research",
      items: [
        "Analyze target audience behavior",
        "Understand customer pain points",
        "Study competitor marketing strategies",
        "Identify marketing gaps & opportunities"
      ],
      icon: <Search className="w-6 h-6 text-white" />
    },
    {
      num: "2",
      title: "Designing & Prototyping",
      items: [
        "Campaign visual mockups",
        "Ad creative designs",
        "Content planning & calendars",
        "Copywriting for ads & captions"
      ],
      icon: <PenTool className="w-6 h-6 text-white" />
    },
    {
      num: "3",
      title: "Development",
      items: [
        "Setting up ad campaigns",
        "Creating landing pages",
        "Configuring tracking & analytics",
        "Audience segmentation"
      ],
      icon: <Code className="w-6 h-6 text-white" />
    },
    {
      num: "4",
      title: "Testing",
      items: [
        "A/B testing of creatives",
        "Split testing headlines",
        "Testing audience groups",
        "Reviewing engagement metrics"
      ],
      icon: <CheckCircle className="w-6 h-6 text-white" />
    },
    {
      num: "5",
      title: "Deployment",
      items: [
        "Launching digital campaigns",
        "Publishing posts & ads",
        "Scheduling content"
      ],
      icon: <Rocket className="w-6 h-6 text-white" />
    },
    {
      num: "6",
      title: "Platform Approval",
      items: [
        "(Optional – Ads Approval)",
        "Facebook/Instagram ad approval",
        "Google search/display ad approval"
      ],
      icon: <ShieldCheck className="w-6 h-6 text-white" />
    }
  ];

  const containerRef = useRef<HTMLElement>(null);
  const rocketRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".process-header", 
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
    );

    tl.fromTo(rocketRef.current, 
      { y: 100, x: -50, opacity: 0, rotation: -45 },
      { y: 0, x: 0, opacity: 1, rotation: 0, duration: 1.5, ease: "back.out(1.2)" },
      "-=0.6"
    );

    gsap.to(rocketRef.current, {
      y: "-=20",
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "sine.inOut"
    });

    tl.fromTo(".process-step", 
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" },
      "-=1"
    );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-[#0a0a0a] py-24 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-20 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="process-header text-4xl md:text-5xl font-bold leading-tight mb-4">360° Digital Marketing</h2>
            <p className="process-header text-gray-400">Our comprehensive 6-step rocket process to launch your brand into the stratosphere.</p>
          </div>
          <div ref={rocketRef} className="w-24 h-24 relative hidden md:block opacity-80">
             <Image src="/services/rocket.png" alt="Rocket" fill className="object-contain" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="process-step bg-[#111111] p-8 rounded-2xl border border-white/5 relative group lg:hover:border-[#f97316]/50 active:border-[#f97316]/50 transition-all">
              <div className="absolute top-6 right-6 text-5xl font-extrabold text-white/5 lg:group-hover:text-[#f97316]/10 group-active:text-[#f97316]/10 transition-colors pointer-events-none">
                {step.num}
              </div>
              
              <div className="w-14 h-14 rounded-full bg-[#f97316] flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <ul className="space-y-3">
                {step.items.map((item, i) => (
                  <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                    <span className="text-[#f97316] mt-1 text-xs">●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
