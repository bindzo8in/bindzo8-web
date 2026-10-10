"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const HeroSection = () => {
    const containerRef = useRef<HTMLElement | null>(null)
    const textRef = useRef<HTMLDivElement | null>(null)
    const imagesRef = useRef<HTMLDivElement | null>(null)

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%',
                toggleActions: 'play none none reverse',
            }
        })

        if (textRef.current?.children) {
            tl.fromTo(
                Array.from(textRef.current.children),
                { y: 50, opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
                { y: 0, opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1, stagger: 0.15, ease: 'power4.out' }
            )
        }

        if (imagesRef.current?.children) {
            tl.fromTo(
                Array.from(imagesRef.current.children),
                { y: 100, opacity: 0, scale: 0.95, rotation: gsap.utils.random(-10, 10, true) },
                { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)' },
                "-=0.6"
            )
        }

        if (imagesRef.current?.children) {
            Array.from(imagesRef.current.children).forEach((el, index) => {
                gsap.to(el, {
                    y: `+=${10 + index * 5}`,
                    duration: 3 + index * 0.5,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    delay: index * 0.2
                })
            })
        }
    }, { scope: containerRef })

    return (
        <section
            className="relative min-h-[calc(100vh-95px)] w-full flex items-center pt-24 pb-16 overflow-hidden bg-[#05050a]"
            ref={containerRef}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#d3325c]/15 via-[#05050a]/40 to-[#05050a] pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-30 flex flex-col lg:flex-row items-center justify-between gap-16">
                
                <div ref={textRef} className="flex-1 flex flex-col items-start text-left max-w-2xl relative z-10">
                    <div className="inline-block px-5 py-2 mb-8 rounded-full border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#d3325c] text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
                        Branding • Strategy • Visual Identity
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white text-balance leading-[1.05] mb-8">
                        We build brands that get <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5b546] to-[#d3325c] italic font-serif pr-2 lowercase">remembered.</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-12 max-w-lg leading-relaxed font-light">
                        From strategy to visual identity, we create distinctive brands that connect with people and stand out in competitive markets.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
                        <button className="px-8 py-4 bg-[#d3325c] hover:bg-[#b0294c] text-white rounded-none font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden">
                            <span className="relative z-10 flex items-center gap-2">
                                Build My Brand <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </span>
                        </button>
                        <button className="px-8 py-4 bg-transparent hover:bg-white/5 text-white border border-white/20 rounded-none font-bold tracking-wide transition-all duration-300 flex items-center justify-center">
                            Explore Our Work
                        </button>
                    </div>
                </div>

                <div ref={imagesRef} className="flex-1 w-full max-w-2xl lg:max-w-none relative aspect-square lg:aspect-auto lg:h-[700px] mt-12 lg:mt-0">
                    <div className="absolute top-10 right-10 w-48 h-64 bg-zinc-900 rounded-sm shadow-2xl rotate-12 overflow-hidden border border-white/10 z-10">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#d3325c]/40 to-gray-900" />
                        <div className="absolute bottom-4 left-4 text-white/50 text-xs font-mono">ID: 001<br/>STATIONERY</div>
                    </div>
                    
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 md:w-80 h-96 bg-zinc-900 rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.6)] -rotate-6 border border-zinc-800 z-30 overflow-hidden group">
                         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600861194942-f883de0dfe96?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700" />
                         <div className="absolute inset-0 bg-gradient-to-t from-[#05050a] via-transparent to-transparent opacity-80" />
                         <h3 className="absolute bottom-6 left-6 text-2xl font-bold tracking-tight text-white">Identity<br/>Systems</h3>
                    </div>

                    <div className="absolute bottom-20 left-4 md:left-10 w-48 md:w-56 h-48 md:h-56 bg-zinc-800 rounded-sm shadow-xl rotate-6 overflow-hidden border border-zinc-700 z-20">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1628147171485-645398cb28be?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-70" />
                    </div>

                    <div className="absolute bottom-10 right-12 md:right-20 w-32 md:w-40 h-32 md:h-40 bg-[#d3325c] rounded-full shadow-[0_0_40px_rgba(211,50,92,0.4)] z-40 flex items-center justify-center p-6 text-center">
                        <div className="text-white">
                            <div className="font-serif italic text-3xl font-bold mb-1">Aa</div>
                            <div className="text-[9px] md:text-[10px] tracking-widest uppercase opacity-80">Type Specimen</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
