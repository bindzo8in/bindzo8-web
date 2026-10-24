"use client"

import Image from 'next/image'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
gsap.registerPlugin(useGSAP)

const getBrandAsset = (filename: string) => `/images/branding-review/${encodeURIComponent(filename)}`

export const HeroSection = () => {
    const containerRef = useRef<HTMLElement | null>(null)
    const textRef = useRef<HTMLDivElement | null>(null)
    const imagesRef = useRef<HTMLDivElement | null>(null)

    useGSAP(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        const tl = gsap.timeline()
        if (textRef.current?.children) {
            tl.fromTo(
                Array.from(textRef.current.children),
                { y: 50, opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
                { y: 0, opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1, stagger: 0.15, ease: 'power4.out' }
            )
        }

        const imageCards = imagesRef.current?.querySelectorAll('figure')
        if (imageCards?.length) {
            tl.fromTo(
                imageCards,
                { y: 100, opacity: 0, scale: 0.95, rotation: gsap.utils.random(-10, 10, true) },
                { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)' },
                "-=0.6"
            )
        }
    }, { scope: containerRef })

    return (
        <section
            className="relative min-h-[calc(100vh-95px)] w-full flex items-center pt-24 pb-16 overflow-hidden bg-[#05050a]"
            ref={containerRef}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#d3325c]/15 via-[#05050a]/40 to-[#05050a] pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-30 flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16">
                
                <div ref={textRef} className="flex min-w-0 flex-1 flex-col items-start text-left max-w-2xl relative z-10 lg:flex-[0.9]">
                    <div className="inline-block px-5 py-2 mb-8 rounded-full border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#d3325c] text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
                        Branding • Strategy • Visual Identity
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-[clamp(3.75rem,5.5vw,5.5rem)] font-black tracking-tight text-white text-balance leading-[1.05] mb-8">
                        We build brands that get <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5b546] to-[#d3325c] italic font-serif pr-2 lowercase">remembered.</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-12 max-w-lg leading-relaxed font-light">
                        From strategy to visual identity, we create distinctive brands that connect with people and stand out in competitive markets.
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                        <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-2">Brand strategy</span>
                        <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-2">Visual identity</span>
                        <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-2">Packaging</span>
                    </div>
                </div>

                <div
                    ref={imagesRef}
                    className="relative w-full max-w-2xl lg:max-w-none lg:flex-[1.1] min-w-0 h-[480px] sm:h-[600px] lg:h-[620px] mt-2 lg:mt-0"
                >
                    <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-[#d3325c]/10 blur-3xl" />
                    <div className="relative grid h-full grid-cols-2 grid-rows-[minmax(0,1.35fr)_minmax(0,1fr)] gap-3 sm:gap-4">
                        <figure className="group relative col-span-2 min-h-0 overflow-hidden rounded-2xl border border-white/10 bg-[#e7ded2] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
                            <div className="absolute inset-x-0 top-0 bottom-16">
                                <Image
                                    src={getBrandAsset('ChatGPT Image Jun 25, 2026, 01_28_54 PM.webp')}
                                    alt="Pakva black pepper packaging design shown on front and back pouches"
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 42vw, 100vw"
                                    className="object-contain p-3 transition-transform duration-700 group-hover:scale-[1.03] sm:p-5"
                                />
                            </div>
                            <figcaption className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-between gap-4 bg-[#101014] px-4 sm:px-6">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-white sm:text-base">Pakva Foods</p>
                                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/55 sm:text-xs">Packaging identity</p>
                                </div>
                                <span className="shrink-0 font-mono text-xs text-[#f5b546]">01 / 03</span>
                            </figcaption>
                        </figure>

                        <figure className="group relative min-h-0 overflow-hidden rounded-2xl border border-white/10 bg-[#26352b] shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
                            <div className="absolute inset-0 bottom-11">
                                <Image
                                    src={getBrandAsset('Artboard 2.webp')}
                                    alt="Yassh natural hair oil product branding"
                                    fill
                                    sizes="(min-width: 1024px) 21vw, 50vw"
                                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                                />
                            </div>
                            <figcaption className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-between gap-2 bg-[#101014] px-3 sm:px-4">
                                <span className="truncate text-xs font-medium text-white sm:text-sm">Yassh Haircare</span>
                                <span className="shrink-0 font-mono text-[10px] text-white/50">02</span>
                            </figcaption>
                        </figure>

                        <figure className="group relative min-h-0 overflow-hidden rounded-2xl border border-white/10 bg-[#17191d] shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
                            <div className="absolute inset-0 bottom-11">
                                <Image
                                    src={getBrandAsset('834t7dnhn -7.webp')}
                                    alt="Tri-fold brochure branding and print design"
                                    fill
                                    sizes="(min-width: 1024px) 21vw, 50vw"
                                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                                />
                            </div>
                            <figcaption className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-between gap-2 bg-[#101014] px-3 sm:px-4">
                                <span className="truncate text-xs font-medium text-white sm:text-sm">Print collateral</span>
                                <span className="shrink-0 font-mono text-[10px] text-white/50">03</span>
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    )
}
