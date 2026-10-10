"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const ShowcaseSection = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!scrollContainerRef.current || !containerRef.current) return;
        
        let ctx = gsap.context(() => {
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
        { title: "Brand Marks", desc: "Primary & Secondary Logos", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop" },
        { title: "Typography", desc: "Type Systems & Hierarchy", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop" },
        { title: "Color Systems", desc: "Palettes & Usage", img: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=800&auto=format&fit=crop" },
        { title: "Packaging", desc: "Product & Box Design", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop" },
        { title: "Stationery", desc: "Business Cards & Letterheads", img: "https://images.unsplash.com/photo-1621845425640-52fb9cc7648d?q=80&w=800&auto=format&fit=crop" },
        { title: "Digital", desc: "Web & Social Applications", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop" },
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
                        <div key={idx} className="showcase-item w-[80vw] lg:w-[50vw] xl:w-[40vw] flex-shrink-0 group">
                            <div className="relative aspect-[4/3] mb-6 overflow-hidden bg-zinc-900 rounded-sm">
                                <div className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${item.img})` }} />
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
