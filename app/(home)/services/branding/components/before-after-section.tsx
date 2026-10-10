"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const BeforeAfterSection = () => {
    const containerRef = useRef<HTMLElement>(null)
    const sliderRef = useRef<HTMLDivElement>(null)
    const [sliderPos, setSliderPos] = useState(50)

    useGSAP(() => {
        if (!containerRef.current) return;
        
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 70%' } }
        )
    }, { scope: containerRef })

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        setSliderPos((x / rect.width) * 100);
    }

    return (
        <section ref={containerRef} className="py-32 bg-[#05050a] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white text-balance">
                        From Ordinary to <span className="text-[#d3325c] font-serif italic normal-case">Iconic</span>
                    </h2>
                    <p className="text-gray-400 font-light text-xl max-w-2xl mx-auto">
                        See how an identity evolves through improvements to logo consistency, typography, color usage, and brand recognition.
                    </p>
                </div>

                {/* Comparison Slider */}
                <div className="max-w-5xl mx-auto relative cursor-col-resize rounded-sm overflow-hidden border border-white/10" 
                     ref={sliderRef}
                     onMouseMove={handleMouseMove}
                     onTouchMove={(e) => {
                         if (!sliderRef.current) return;
                         const rect = sliderRef.current.getBoundingClientRect();
                         const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
                         setSliderPos((x / rect.width) * 100);
                     }}
                >
                    <div className="relative aspect-[16/9] w-full bg-zinc-900">
                        {/* Before Image (Background) */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-50 grayscale" />
                        <div className="absolute top-6 right-6 bg-black/60 text-white px-4 py-1 text-sm font-bold tracking-widest uppercase backdrop-blur-sm border border-white/10">Before</div>
                        
                        {/* After Image (Clipped) */}
                        <div 
                            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600861194942-f883de0dfe96?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center"
                            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                        />
                        <div 
                            className="absolute top-6 left-6 bg-[#d3325c] text-white px-4 py-1 text-sm font-bold tracking-widest uppercase shadow-lg"
                            style={{ opacity: sliderPos > 15 ? 1 : 0, transition: 'opacity 0.2s' }}
                        >
                            After
                        </div>

                        {/* Slider Handle */}
                        <div 
                            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10"
                            style={{ left: `${sliderPos}%` }}
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg pointer-events-none">
                                <div className="w-6 h-6 flex justify-between items-center opacity-50">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3 h-3"><path d="M15 18l-6-6 6-6" /></svg>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3 h-3"><path d="M9 18l6-6-6-6" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
