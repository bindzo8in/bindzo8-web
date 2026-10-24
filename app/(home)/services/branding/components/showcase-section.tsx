"use client"

import Image from 'next/image'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const getBrandAsset = (filename: string) => `/images/branding-review/${encodeURIComponent(filename)}`

export const ShowcaseSection = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!scrollContainerRef.current || !containerRef.current) return;
        
        const ctx = gsap.context(() => {
            const sections = gsap.utils.toArray(".showcase-item");
            
            gsap.to(sections, {
                xPercent: -100 * (sections.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    end: "+=3000",
                    invalidateOnRefresh: true
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, { scope: containerRef });

    const items = [
        { title: "Product Packaging", desc: "Distinctive, shelf-ready product design", img: getBrandAsset('Artboard 3.webp') },
        { title: "Brand Brochure", desc: "A complete identity across print collateral", img: getBrandAsset('ChatGPT Image Jul 13, 2026, 10_42_12 AM.webp') },
        { title: "Campaign Design", desc: "Promotional artwork for brand touchpoints", img: getBrandAsset('Flyer.webp') },
        { title: "Product Identity", desc: "Packaging that brings a product brand to life", img: getBrandAsset('Moringa CAPSULES.webp') },
        { title: "Visual Identity", desc: "Consistent brand expression across materials", img: getBrandAsset('Artboard 2.webp') },
    ];

    return (
        <section ref={containerRef} className="relative bg-[#05050a] py-24 overflow-hidden border-t border-white/5 h-screen flex flex-col justify-center">
            <div className="container mx-auto px-6 mb-16 shrink-0">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white">
                    Identity in <br/> <span className="text-[#d3325c] font-serif italic normal-case font-light">every detail</span>
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl font-light">
                    A brand is more than a logo. It’s an immersive system that spans every touchpoint. We craft comprehensive identities that look exceptional anywhere.
                </p>
            </div>

            <div className="flex w-full overflow-hidden flex-1 items-center">
                <div ref={scrollContainerRef} className="flex gap-8 px-6 lg:px-20 w-[600vw] lg:w-[400vw] h-full items-center">
                    {items.map((item, idx) => (
                        <div key={item.title} className="showcase-item w-[80vw] lg:w-[50vw] xl:w-[40vw] flex-shrink-0 group">
                            <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-zinc-900 rounded-sm">
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 scale-110 bg-cover bg-center opacity-50 blur-2xl transition-opacity duration-700 group-hover:opacity-70"
                                    style={{ backgroundImage: `url(${item.img})` }}
                                />
                                <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    sizes="(min-width: 1280px) 40vw, (min-width: 1024px) 50vw, 80vw"
                                    className="object-contain p-4 md:p-6 transition-transform duration-700 group-hover:scale-[1.02]"
                                />
                                <div className="absolute inset-0 border border-white/10" />
                            </div>
                            <div className="flex items-center justify-between border-t border-white/10 pt-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{item.title}</h3>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                                <span className="text-[#d3325c] font-mono text-sm">0{idx + 1}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
