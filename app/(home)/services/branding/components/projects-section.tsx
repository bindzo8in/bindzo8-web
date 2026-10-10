"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const ProjectsSection = () => {
    const containerRef = useRef<HTMLElement>(null)
    const projectsRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!projectsRef.current) return;
        
        const projects = gsap.utils.toArray(projectsRef.current.children);
        
        projects.forEach((proj: any, i) => {
            gsap.fromTo(proj,
                { y: 100, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: proj,
                        start: 'top 75%',
                    }
                }
            )
            
            // Image parallax
            const img = proj.querySelector('.parallax-img');
            if (img) {
                gsap.to(img, {
                    yPercent: 15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: proj,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                })
            }
        });
    }, { scope: containerRef })

    const projects = [
        {
            name: "Lumina Coffee",
            industry: "Food & Beverage",
            services: "Brand Identity, Packaging, Digital",
            rationale: "Creating a warm, minimal, and highly recognizable identity for an artisanal coffee roaster aiming to stand out on retail shelves.",
            img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1000&auto=format&fit=crop"
        },
        {
            name: "Aura Cosmetics",
            industry: "Beauty & Skincare",
            services: "Strategy, Visual Identity, Packaging",
            rationale: "A premium, sophisticated brand system that balances clinical trust with luxurious aesthetics for a modern skincare line.",
            img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop"
        }
    ]

    return (
        <section ref={containerRef} className="py-32 bg-[#05050a] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-white">
                            Featured <span className="text-[#d3325c] font-serif italic normal-case">Projects</span>
                        </h2>
                        <p className="text-gray-400 font-light text-xl max-w-lg">
                            Selected case studies demonstrating our approach to brand identity.
                        </p>
                    </div>
                    <button className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:text-[#f5b546] transition-colors duration-300 group">
                        View All Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div ref={projectsRef} className="flex flex-col gap-24 lg:gap-32">
                    {projects.map((proj, idx) => (
                        <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
                            {/* Image Container */}
                            <div className="w-full lg:w-3/5 aspect-[4/3] relative overflow-hidden bg-zinc-900 rounded-sm">
                                <div 
                                    className="parallax-img absolute inset-0 -top-[15%] h-[130%] bg-cover bg-center"
                                    style={{ backgroundImage: `url(${proj.img})` }}
                                />
                            </div>
                            
                            {/* Content */}
                            <div className="w-full lg:w-2/5 flex flex-col items-start">
                                <div className="text-[#d3325c] font-mono text-sm mb-4 border border-[#d3325c]/30 px-3 py-1 bg-[#d3325c]/10">
                                    {proj.industry}
                                </div>
                                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">{proj.name}</h3>
                                <p className="text-xl text-gray-300 font-serif italic mb-6">
                                    {proj.services}
                                </p>
                                <p className="text-gray-400 font-light text-lg mb-8 leading-relaxed">
                                    {proj.rationale}
                                </p>
                                <button className="pb-2 border-b-2 border-white/20 hover:border-[#d3325c] text-white font-bold tracking-widest uppercase text-sm transition-colors duration-300">
                                    Read Case Study
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
