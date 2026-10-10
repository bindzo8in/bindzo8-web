"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const ProcessSection = () => {
    const containerRef = useRef<HTMLElement>(null)
    const stepsRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!stepsRef.current) return;
        
        gsap.fromTo(stepsRef.current.children, 
            { y: 50, opacity: 0, scale: 0.95 },
            { 
                y: 0, opacity: 1, scale: 1,
                stagger: 0.2, 
                duration: 0.8, 
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                }
            }
        )
    }, { scope: containerRef })

    const processSteps = [
        { num: "01", title: "Discover", desc: "Understand the business, audience, market, and objectives." },
        { num: "02", title: "Define", desc: "Establish brand positioning, personality, messaging, and creative direction." },
        { num: "03", title: "Design", desc: "Develop logo concepts, typography, colors, and the visual identity system." },
        { num: "04", title: "Refine", desc: "Present concepts, collect feedback, and refine the selected direction." },
        { num: "05", title: "Deliver", desc: "Prepare approved brand assets, guidelines, and relevant final files." }
    ]

    return (
        <section ref={containerRef} className="py-32 bg-[#05050a] overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white text-balance">
                        Our Branding <span className="text-[#d3325c] font-serif italic normal-case">Process</span>
                    </h2>
                    <p className="text-gray-400 font-light text-xl max-w-2xl mx-auto">
                        A structured approach to transforming businesses into iconic brands.
                    </p>
                </div>

                <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {processSteps.map((step, idx) => (
                        <div key={idx} className="relative group">
                            {/* Connector Line */}
                            {idx !== processSteps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-[1px] bg-white/10" />
                            )}
                            
                            <div className="relative z-10 bg-[#05050a] border border-white/5 p-8 rounded-sm hover:border-[#d3325c]/50 transition-colors duration-500 h-full flex flex-col">
                                <div className="text-5xl font-black text-white/5 mb-6 group-hover:text-[#d3325c]/20 transition-colors duration-500">
                                    {step.num}
                                </div>
                                <h3 className="text-3xl font-bold text-white tracking-tight mb-4 group-hover:text-[#f5b546] transition-colors duration-300">
                                    {step.title}
                                </h3>
                                <p className="text-gray-400 font-light text-sm leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
