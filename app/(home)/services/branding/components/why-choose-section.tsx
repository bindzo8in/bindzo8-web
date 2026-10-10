"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2 } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const WhyChooseSection = () => {
    const containerRef = useRef<HTMLElement>(null)
    const listRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!listRef.current) return;
        
        gsap.fromTo(listRef.current.children, 
            { x: -50, opacity: 0 },
            { 
                x: 0, opacity: 1, 
                stagger: 0.15, 
                duration: 0.8, 
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                }
            }
        )
    }, { scope: containerRef })

    const points = [
        { title: "Strategy Before Decoration", desc: "We don't just make things look pretty. Every design decision is rooted in your business goals and audience psychology." },
        { title: "Consistent Across Touchpoints", desc: "A unified identity system that works flawlessly across web, print, social media, and packaging." },
        { title: "Custom Creative Direction", desc: "No templates. No reused assets. We build unique visual worlds tailored specifically to your brand's personality." },
        { title: "Production-Ready Deliverables", desc: "You receive organized, accessible, and correctly formatted files ready for developers, printers, and your internal team." },
        { title: "Scalable Design Systems", desc: "We create flexible brand guidelines that can grow and adapt as your business expands into new markets." }
    ]

    return (
        <section ref={containerRef} className="py-32 bg-[#05050a] border-t border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#d3325c]/10 via-[#05050a]/40 to-[#05050a] pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
                    <div className="lg:w-1/2 w-full">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white text-balance">
                            Why Choose <span className="text-[#d3325c] font-serif italic normal-case">Us</span>
                        </h2>
                        <p className="text-gray-400 font-light text-xl max-w-lg mb-10">
                            We bridge the gap between strategic thinking and exceptional design execution.
                        </p>
                        
                        {/* Abstract visual element */}
                        <div className="relative aspect-square max-w-md bg-zinc-900 rounded-full border border-white/5 flex items-center justify-center p-8 overflow-hidden group">
                             <div className="absolute inset-0 bg-[#d3325c]/5 group-hover:bg-[#d3325c]/10 transition-colors duration-700" />
                             <div className="w-full h-full border border-[#d3325c]/20 rounded-full animate-[spin_30s_linear_infinite]" />
                             <div className="absolute w-2/3 h-2/3 border border-[#d3325c]/40 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                             <div className="absolute w-1/3 h-1/3 bg-[#d3325c]/20 rounded-full blur-xl animate-pulse" />
                             <div className="absolute inset-0 flex items-center justify-center font-serif italic text-4xl text-white/80">Strategy</div>
                        </div>
                    </div>
                    
                    <div className="lg:w-1/2 w-full" ref={listRef}>
                        {points.map((point, idx) => (
                            <div key={idx} className="flex gap-6 mb-10 last:mb-0 group">
                                <div className="mt-1">
                                    <CheckCircle2 className="w-6 h-6 text-[#d3325c]/50 group-hover:text-[#d3325c] transition-colors duration-300" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 tracking-wide group-hover:text-[#f5b546] transition-colors duration-300">{point.title}</h3>
                                    <p className="text-gray-400 font-light leading-relaxed">{point.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
