"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, MessageSquare } from 'lucide-react'
import Link from 'next/link'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const CTASection = () => {
    const containerRef = useRef<HTMLElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!contentRef.current) return;
        
        gsap.fromTo(contentRef.current.children,
            { y: 50, opacity: 0 },
            { 
                y: 0, opacity: 1, 
                duration: 1, 
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%'
                }
            }
        )
    }, { scope: containerRef })

    return (
        <section ref={containerRef} className="relative py-32 lg:py-48 bg-[#05050a] overflow-hidden">
            {/* Cinematic Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#d3325c]/20 via-[#05050a]/80 to-[#05050a] pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d3325c]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
                
                {/* Visual Composition */}
                <div className="flex gap-4 mb-12 opacity-80 mix-blend-screen pointer-events-none select-none">
                     <div className="w-16 h-16 rounded-full border border-[#d3325c]/30 flex items-center justify-center text-[#d3325c] font-serif italic text-2xl">A</div>
                     <div className="w-16 h-16 bg-zinc-800 rounded-sm flex items-center justify-center text-white font-mono text-xs shadow-lg rotate-12 border border-white/5">001</div>
                     <div className="w-16 h-16 bg-gradient-to-br from-[#f5b546] to-[#d3325c] rounded-full blur-md" />
                </div>

                <div ref={contentRef} className="max-w-4xl flex flex-col items-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight mb-6 text-white text-balance leading-[1.05]">
                        Your next chapter deserves a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5b546] to-[#d3325c] italic font-serif lowercase pr-2">better brand.</span>
                    </h2>
                    
                    <p className="text-xl text-gray-300 mb-12 max-w-2xl leading-relaxed font-light">
                        Let's create a brand identity that reflects your vision and makes your business recognizable in any market.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
                        <Link href="/contact" className="px-8 py-5 bg-[#d3325c] hover:bg-[#b0294c] text-white rounded-none font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden">
                            <span className="relative z-10 flex items-center gap-2 text-lg">
                                Start Your Branding Project <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </span>
                            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                        </Link>
                        
                        <Link href="/contact" className="px-8 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-none font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-3">
                            <MessageSquare className="w-5 h-5 opacity-70" /> Talk to Our Team
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    )
}
