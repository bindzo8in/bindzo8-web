"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { num: "01", title: "Discovery", desc: "Understanding your business goals, target audience, and technical requirements to form a solid strategy.", img: "/mobile_step_slide/1.png" },
  { num: "02", title: "UI/UX Design", desc: "Creating wireframes, prototypes, and high-fidelity UI designs focused on user experience.", img: "/mobile_step_slide/2.png" },
  { num: "03", title: "Development", desc: "Writing clean, scalable code using agile methodologies and modern tech stacks.", img: "/mobile_step_slide/3.png" },
  { num: "04", title: "QA & Testing", desc: "Rigorous testing across multiple devices to ensure a bug-free, smooth performance.", img: "/screen.png" },
  { num: "05", title: "Deployment", desc: "Launching the app on the App Store and Google Play, managing all technical guidelines.", img: "/services/rocket.png" }
];

const processOverview = [
  { num: "01", title: "Discover", detail: "Align goals, users, and scope." },
  { num: "02", title: "Design", detail: "Shape flows and interface." },
  { num: "03", title: "Develop", detail: "Build and integrate features." },
  { num: "04", title: "Validate", detail: "Test quality across devices." },
  { num: "05", title: "Launch", detail: "Publish, monitor, and improve." },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const sections = gsap.utils.toArray<HTMLElement>(".process-panel");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + scrollContainerRef.current?.offsetWidth
        }
      });
    });

    // Mobile animation
    mm.add("(max-width: 1023px)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".process-panel-mobile");
      items.forEach((item) => {
        gsap.from(item, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: "top 85%"
          }
        });
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 lg:py-0 bg-transparent overflow-hidden relative border-y border-white/10">
      
      {/* Desktop Horizontal Scroll Layout */}
      <div className="hidden lg:flex h-screen items-center" ref={scrollContainerRef}>
        
        {/* Intro Panel */}
        <div className="process-panel w-screen h-full flex-shrink-0 flex items-center justify-center px-12 relative">
           <div className="max-w-5xl text-center">
             <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-white">Our Proven <br/><span className="text-white/50">Process.</span></h2>
             <p className="mx-auto max-w-2xl text-xl leading-relaxed text-white/70">From the first product conversation to launch day, we turn your idea into a reliable mobile experience through clear milestones, collaborative decisions, and careful quality checks.</p>
             <ol className="mt-12 grid grid-cols-5 gap-3 text-left">
               {processOverview.map((item) => (
                 <li key={item.num} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                   <span className="mb-3 block text-sm font-bold tracking-widest text-[#d3325c]">{item.num}</span>
                   <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                   <p className="text-sm leading-relaxed text-white/60">{item.detail}</p>
                 </li>
               ))}
             </ol>
           </div>
           <div className="absolute bottom-20 right-20 flex items-center gap-4 text-white/50 font-bold tracking-widest uppercase text-sm">
             Scroll <div className="w-16 h-px bg-white/20"></div>
           </div>
        </div>

        {/* Step Panels */}
        {steps.map((step, i) => (
          <div key={i} className="process-panel w-screen h-full flex-shrink-0 flex items-center justify-center px-12 relative">
            <div className="absolute top-0 left-0 w-full h-full bg-white/5 -z-10" />
            <div className="max-w-3xl w-full grid grid-cols-12 gap-12 items-center">
              <div className="col-span-12 lg:col-span-5 relative w-full h-[30vh] lg:h-[50vh] flex items-center justify-center order-2 lg:order-1">
                <div className="absolute inset-0 bg-[#d3325c]/5 rounded-full blur-3xl -z-10" />
                <Image 
                  src={step.img} 
                  alt={step.title} 
                  fill 
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="col-span-12 lg:col-span-7 flex flex-col gap-6 order-1 lg:order-2 relative">
                <div className="absolute -top-10 lg:-top-20 -left-10 lg:-left-20 text-[10rem] lg:text-[15rem] font-black leading-none tracking-tighter text-white/5 opacity-50 select-none pointer-events-none -z-10">
                  {step.num}
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-white mt-8 lg:mt-0">{step.title}</h3>
                <p className="text-xl lg:text-2xl text-white/70 leading-relaxed max-w-xl">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Vertical Layout */}
      <div className="lg:hidden container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight mb-4 text-white">Our Proven Process</h2>
          <p className="text-lg text-white/70">From concept to launch, our streamlined methodology ensures your vision becomes a successful reality.</p>
        </div>
        <div className="flex flex-col gap-12 relative border-l-2 border-white/10 ml-4 pl-8 py-4">
          {steps.map((step, i) => (
            <div key={i} className="process-panel-mobile relative">
              <div className="absolute -left-[43px] top-0 w-8 h-8 rounded-full bg-[#05050a] border-4 border-[#d3325c] flex items-center justify-center z-10" />
              <div className="text-[#d3325c] font-black text-xl mb-2">Step {step.num}</div>
              <h3 className="text-3xl font-bold mb-3 text-white">{step.title}</h3>
              <p className="text-lg text-white/70 mb-6">{step.desc}</p>
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10 p-4">
                <Image src={step.img} alt={step.title} fill className="object-contain drop-shadow-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
