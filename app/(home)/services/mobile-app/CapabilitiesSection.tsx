"use client";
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
              
              <div className="relative w-full aspect-square mt-8 rounded-3xl overflow-hidden border border-white/10 bg-white/5 p-8 hidden lg:block">
                <div className="absolute inset-0 bg-[#d3325c]/10 rounded-full blur-[80px] -z-10" />
                <img src="/mobile_app.png" alt="Mobile App Expertise" className="w-full h-full object-contain drop-shadow-2xl hover:scale-110 transition-transform duration-700" />
              </div>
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
