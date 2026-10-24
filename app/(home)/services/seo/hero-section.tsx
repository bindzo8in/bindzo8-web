"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { BlobAnimation } from './BlobAnimation'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const HeroSection = ({ heading, subHeading }: { heading: string, subHeading: string }) => {
    const containerRef = useRef<HTMLElement | null>(null)
    const textRef = useRef<HTMLDivElement | null>(null)
    const copyRef = useRef<HTMLDivElement | null>(null)
    const svgContainerRef = useRef<HTMLDivElement | null>(null)
    const [svgContent, setSvgContent] = useState<string>('')

    useEffect(() => {
        // Fetch the SVG as text so we can inject it inline and animate its internal IDs
        fetch('/seo_container.svg')
            .then(res => res.text())
            .then(text => setSvgContent(text))
            .catch(err => console.error("Failed to load SVG:", err))
    }, [])

    useGSAP(() => {
        if (!svgContent) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%',
                toggleActions: 'play none none reverse',
            }
        })

        // Text reveal
        if (textRef.current?.children) {
            tl.fromTo(
                Array.from(textRef.current.children),
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
            )
        }

        if (copyRef.current?.children) {
            tl.fromTo(
                Array.from(copyRef.current.children),
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' },
                "-=0.5"
            )
        }

        // Target internal IDs from the loaded SVG
        const searchBar = document.getElementById('search_bar')
        const human = document.getElementById('human')
        const container = document.getElementById('container') // Group wrapper

        if (container) {
           gsap.set(container, { transformOrigin: 'center center' })
        }

        if (searchBar && human) {
            // Animate search bar sliding up
            tl.fromTo(
                searchBar,
                { y: 300, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(1.5)' },
                "-=0.5"
            )
            // Animate human popping in
            tl.fromTo(
                human,
                { scale: 0.8, opacity: 0, y: 100 },
                { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.7)' },
                "-=0.8"
            )

            // Add continuous floating effect to the human
            gsap.to(container, {
                y: -30,
                duration: 1.5,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut',
                delay: 0.5
            })
        }
    }, { scope: containerRef, dependencies: [svgContent] })

    return (
        <section
            className="relative min-h-[calc(100vh-95px)] w-full font-kumbh bg-[#05050a] flex items-center pt-20 pb-10 overflow-hidden"
            ref={containerRef}
        >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-[#E7325C]/15 via-[#05050a]/40 to-[#05050a] pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-30 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                
                <div 
                    ref={textRef}
                    className="max-w-2xl lg:col-start-1 lg:row-start-1"
                >
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-[#E7325C]/30 bg-[#E7325C]/10 text-[#E7325C] text-sm font-semibold tracking-wider uppercase backdrop-blur-sm">
                        Premium SEO Services
                    </div>
                    <h1 aria-label={heading} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                        SEO <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
                            (Search Engine Optimization)
                        </span>
                    </h1>
                </div>

                {/* Illustration follows the title on small screens and remains at right on desktop. */}
                <div 
                    ref={svgContainerRef}
                    className="w-full max-w-3xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none relative aspect-square lg:aspect-auto lg:h-[600px] flex justify-center items-center"
                >
                    {svgContent ? (
                        <div 
                            dangerouslySetInnerHTML={{ __html: svgContent }} 
                            className="w-full h-full max-h-[600px] flex justify-center items-center drop-shadow-[0_0_30px_rgba(231,50,92,0.15)] [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-h-full"
                        />
                    ) : (
                        <div className="w-32 h-32 rounded-full border-4 border-[#E7325C]/30 border-t-[#E7325C] animate-spin" />
                    )}
                </div>

                <div
                    ref={copyRef}
                    className="flex max-w-2xl flex-col items-start text-left lg:col-start-1 lg:row-start-2"
                >
                    <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                        {subHeading}
                    </p>
                    <div className="flex w-full flex-col sm:w-auto sm:flex-row gap-4">
                        <button className="px-8 py-4 bg-gradient-to-r from-[#E7325C] to-[#EF8030] hover:opacity-90 text-white rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(231,50,92,0.35)] hover:shadow-[0_0_30px_rgba(231,50,92,0.55)] relative overflow-hidden">
                            <span className="relative z-10 flex items-center gap-2">
                                Start Ranking <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                        </button>
                    </div>
                </div>
            </div>

            <BlobAnimation containerRef={containerRef} />
        </section>
    )
}

export { HeroSection }