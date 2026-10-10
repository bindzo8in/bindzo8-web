const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'app', '(home)', 'services', 'mobile-app');

const files = {
  'NewHeroSection.tsx': `"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Smartphone, Code, Zap } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function NewHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline();
      
      // Initial entrance
      tl.from(contentRef.current!.children, { 
        y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power4.out" 
      })
      .from(imageWrapperRef.current, { 
        y: 100, opacity: 0, scale: 0.9, duration: 1.2, ease: "power4.out" 
      }, "-=0.8")
      .from([card1Ref.current, card2Ref.current], {
        scale: 0.8, opacity: 0, y: 50, duration: 1, stagger: 0.2, ease: "back.out(1.5)"
      }, "-=0.8");
      
      // Scroll parallax
      gsap.to(imageWrapperRef.current, {
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(card1Ref.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        }
      });

      gsap.to(card2Ref.current, {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        }
      });
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.from([contentRef.current!.children, imageWrapperRef.current], {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out"
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-[95vh] flex flex-col items-center justify-center pt-32 pb-24 overflow-hidden bg-transparent">
      {/* Abstract Background Gradients */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#d3325c]/10 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#d3325c]/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Content */}
        <div ref={contentRef} className="col-span-1 lg:col-span-6 flex flex-col gap-8 text-center lg:text-left z-20 mt-8 lg:mt-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 w-fit mx-auto lg:mx-0 backdrop-blur-md">
            <Smartphone className="w-4 h-4 text-[#d3325c]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#d3325c]">Mobile App Development</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white text-balance leading-[1.05]">
            Turn Ideas Into <br className="hidden lg:block" />
            <span className="text-white/50">Experiences.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            We design and develop mobile applications that combine intuitive experiences, reliable functionality, and thoughtful technology to help businesses grow.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 justify-center lg:justify-start">
            <Link href="/contact" className="group inline-flex items-center justify-center rounded-full bg-[#d3325c] text-white px-8 py-4 text-base font-bold transition-all hover:bg-[#d3325c]/90 w-full sm:w-auto shadow-lg hover:shadow-[#d3325c]/20 hover:-translate-y-1">
              Discuss Your App
            </Link>
            <Link href="/portfolio" className="group inline-flex items-center justify-center rounded-full border-2 border-white/10 bg-[#05050a]/50 backdrop-blur-sm px-8 py-4 text-base font-bold transition-all hover:border-[#d3325c] hover:bg-white/10 w-full sm:w-auto">
              Explore Our Work <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Visuals */}
        <div className="col-span-1 lg:col-span-6 relative w-full h-[60vh] lg:h-[80vh] flex items-center justify-center mt-12 lg:mt-0">
          <div ref={imageWrapperRef} className="relative w-full max-w-[450px] lg:max-w-[550px] aspect-[4/5] z-10">
             <Image 
                src="/mobile-app-development-hero.webp" 
                alt="Smartphone App Mockup"
                fill
                priority
                className="object-contain drop-shadow-2xl"
             />
          </div>

          {/* Floating UI Card 1 */}
          <div ref={card1Ref} className="hidden lg:flex absolute top-[15%] -left-[10%] z-20 bg-[#05050a]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl flex-col gap-3 w-64">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d3325c]/20 flex items-center justify-center">
                <Code className="w-5 h-5 text-[#d3325c]" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Native Performance</div>
                <div className="text-xs text-white/50">iOS & Android</div>
              </div>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="w-[85%] h-full bg-[#d3325c] rounded-full"></div>
            </div>
          </div>

          {/* Floating UI Card 2 */}
          <div ref={card2Ref} className="hidden lg:flex absolute bottom-[20%] -right-[5%] z-20 bg-[#05050a]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl flex-col gap-3 w-56">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d3325c]/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#d3325c]" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Lightning Fast</div>
                <div className="text-xs text-white/50">Optimized load</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`,
  'ProcessSection.tsx': `"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { num: "01", title: "Discovery", desc: "Understanding your business goals, target audience, and technical requirements to form a solid strategy." },
  { num: "02", title: "UI/UX Design", desc: "Creating wireframes, prototypes, and high-fidelity UI designs focused on user experience." },
  { num: "03", title: "Development", desc: "Writing clean, scalable code using agile methodologies and modern tech stacks." },
  { num: "04", title: "QA & Testing", desc: "Rigorous testing across multiple devices to ensure a bug-free, smooth performance." },
  { num: "05", title: "Deployment", desc: "Launching the app on the App Store and Google Play, managing all technical guidelines." }
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const sections = gsap.utils.toArray(".process-panel");
      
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
      const items = gsap.utils.toArray(".process-panel-mobile");
      items.forEach((item: any) => {
        gsap.from(item, {
          y: 50, opacity: 0, duration: 0.8,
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
           <div className="max-w-2xl text-center">
             <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-white">Our Proven <br/><span className="text-white/50">Process.</span></h2>
             <p className="text-xl text-white/70">From concept to launch, our streamlined methodology ensures your vision becomes a successful reality.</p>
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
              <div className="col-span-5 text-[15rem] font-black leading-none tracking-tighter text-white/5 opacity-50 select-none">
                {step.num}
              </div>
              <div className="col-span-7 flex flex-col gap-6">
                <h3 className="text-5xl font-bold text-white">{step.title}</h3>
                <p className="text-2xl text-white/70 leading-relaxed">{step.desc}</p>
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
              <p className="text-lg text-white/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`,
  'ValueProposition.tsx': `"use client";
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          <div className="bento-card md:col-span-2 row-span-1 bg-white/5 rounded-[2rem] p-8 md:p-12 border border-white/10 flex flex-col justify-between hover:bg-white/10 transition-colors group">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Globe className="w-8 h-8 text-[#d3325c]" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Native & Cross-Platform</h3>
              <p className="text-white/70 text-lg max-w-md">High-performance applications tailored for iOS and Android, ensuring consistent experiences everywhere.</p>
            </div>
          </div>

          <div className="bento-card md:col-span-1 row-span-1 bg-[#d3325c] text-white rounded-[2rem] p-8 md:p-12 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3">Uncompromising Performance</h3>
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

          <div className="bento-card md:col-span-2 row-span-1 border border-white/10 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start md:items-end justify-between relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent -z-10" />
            <div className="flex-1">
              <div className="w-16 h-16 rounded-2xl bg-[#d3325c]/20 flex items-center justify-center mb-12 group-hover:-translate-y-2 transition-transform">
                <Cpu className="w-8 h-8 text-[#d3325c]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Future-Proof Architecture</h3>
              <p className="text-white/70 text-lg">Scalable codebases built on modern technology stacks that adapt as your business grows.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
`,
  'CapabilitiesSection.tsx': `"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Palette, Code2, Database, Rocket } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const capabilities = [
  { icon: Palette, title: "UI/UX Design", text: "We craft intuitive, user-centric interfaces that keep users engaged and reduce friction in every digital journey. Our design philosophy prioritizes clarity, accessibility, and visual delight." },
  { icon: Code2, title: "Custom Development", text: "From complex algorithms to real-time data synchronization, we write clean, scalable code for your exact requirements natively for iOS and Android, or using efficient cross-platform frameworks." },
  { icon: Database, title: "Backend Integration", text: "Seamless connection to robust APIs, cloud databases, and third-party services that power your app's core functionality while remaining highly secure and infinitely scalable." },
  { icon: Rocket, title: "Maintenance & Support", text: "Continuous optimization, feature updates, and performance monitoring to ensure your app stays ahead of the curve and fully compatible with the latest OS versions." }
];

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = gsap.utils.toArray(".cap-item");
    items.forEach((item: any) => {
      gsap.from(item, {
        y: 50, opacity: 0, duration: 0.8,
        scrollTrigger: {
          trigger: item,
          start: "top 80%"
        }
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-white/[0.02] relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Sticky Left Column */}
          <div className="lg:w-5/12">
            <div className="sticky top-32 flex flex-col gap-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-balance leading-tight text-white">
                End-to-End <br/>App Expertise.
              </h2>
              <p className="text-xl text-white/70 leading-relaxed">
                We handle every aspect of the development lifecycle, bringing deep technical expertise and creative vision to every phase of your project.
              </p>
            </div>
          </div>
          
          {/* Scrolling Right Column */}
          <div className="lg:w-7/12 flex flex-col gap-8">
            {capabilities.map((cap, i) => (
              <div key={i} className="cap-item bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-sm hover:shadow-xl hover:border-[#d3325c]/50 transition-all duration-500 group">
                <div className="w-20 h-20 rounded-2xl bg-[#d3325c]/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 border border-[#d3325c]/20">
                  <cap.icon className="w-10 h-10 text-[#d3325c]" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-white">{cap.title}</h3>
                <p className="text-lg text-white/70 leading-relaxed">
                  {cap.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
`,
  'TechStackSection.tsx': `"use client";
import { Marquee } from "@/components/ui/marquee";

const technologies = [
  "React Native", "Flutter", "Swift", "Kotlin", "Objective-C", "Java", 
  "Node.js", "Firebase", "AWS", "GraphQL", "PostgreSQL", "MongoDB"
];

export function TechStackSection() {
  return (
    <section className="py-24 bg-transparent overflow-hidden border-y border-white/10">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">Powered by Modern Technology</h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto">We utilize the best-in-class frameworks and infrastructure to build robust applications.</p>
      </div>
      
      <div className="relative w-full overflow-hidden flex flex-col gap-6">
        {/* Fading edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#05050a] z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#05050a] z-10"></div>
        
        <Marquee pauseOnHover className="[--duration:40s]">
          {technologies.map((tech, i) => (
            <div key={i} className="mx-4 px-10 py-5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-sm">
              <span className="text-xl font-bold text-white/80">{tech}</span>
            </div>
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="[--duration:45s]">
          {technologies.reverse().map((tech, i) => (
            <div key={i} className="mx-4 px-10 py-5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-sm">
              <span className="text-xl font-bold text-white/80">{tech}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
`,
  'CTASection.tsx': `"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      scale: 0.95,
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%"
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-transparent relative px-6">
      <div className="container mx-auto">
        <div ref={cardRef} className="max-w-6xl mx-auto bg-[#d3325c] text-white rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden flex flex-col items-center shadow-2xl">
          
          {/* Abstract background shapes inside CTA */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/20 rounded-full blur-[60px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl flex flex-col items-center">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[1.1] text-balance">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl leading-relaxed">
              Let's discuss how our mobile app development services can help you reach your audience and achieve your business goals.
            </p>
            <Link href="/contact" className="group inline-flex items-center justify-center rounded-full bg-white text-[#d3325c] px-10 py-5 text-xl font-bold transition-transform hover:scale-105 shadow-xl hover:shadow-white/20">
              Start Your Project <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
`,
  'page.tsx': `import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";

import { NewHeroSection } from "./NewHeroSection";
import { ValueProposition } from "./ValueProposition";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ProcessSection } from "./ProcessSection";
import { TechStackSection } from "./TechStackSection";
import { CTASection } from "./CTASection";

export const metadata: Metadata = {
  title: "Mobile App Development Services",
  description: "Custom Android & iOS apps built for performance, security, and scalability. We turn your ideas into seamless digital experiences.",
  alternates: {
    canonical: "/services/mobile-app",
  },
};

const Page = () => {
  return (
    <main className="w-full font-kumbh bg-[#05050a] text-white selection:bg-[#d3325c] selection:text-white overflow-x-hidden">
      <JsonLd data={getServiceSchema("Mobile App Development", "Custom Android & iOS apps built for performance, security & scalability.")} />
      
      <NewHeroSection />
      <ValueProposition />
      <CapabilitiesSection />
      <ProcessSection />
      <TechStackSection />
      <CTASection />
      
    </main>
  );
};

export default Page;
`
};

for (const [filename, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(dir, filename), content);
  console.log('Updated', filename);
}
