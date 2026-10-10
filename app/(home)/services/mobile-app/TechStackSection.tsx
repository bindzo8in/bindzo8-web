"use client";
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
