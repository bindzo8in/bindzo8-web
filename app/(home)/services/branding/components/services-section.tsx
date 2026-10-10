"use client"

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const ServicesSection = () => {
    const containerRef = useRef<HTMLElement>(null)
    const listRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!listRef.current) return;
        
        gsap.fromTo(listRef.current.children, 
            { y: 50, opacity: 0 },
            { 
                y: 0, opacity: 1, 
                stagger: 0.1, 
                duration: 0.8, 
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                }
            }
        )
    }, { scope: containerRef })

    const services = [
        {
            title: "Brand Strategy",
            items: ["Brand positioning", "Audience and competitor research", "Brand personality and messaging direction"]
        },
        {
            title: "Logo Design",
            items: ["Primary logo", "Secondary logo variations", "Brand marks and logo usage"]
        },
        {
            title: "Visual Identity",
            items: ["Color palette", "Typography system", "Graphic elements and visual language"]
        },
        {
            title: "Packaging Design",
            items: ["Product labels", "Packaging concepts", "Variant and SKU consistency", "Print-ready artwork"]
        },
        {
            title: "Brand Collateral",
            items: ["Business cards", "Stationery", "Marketing materials", "Social media identity"]
        },
        {
            title: "Brand Guidelines",
            items: ["Logo rules", "Color and typography specifications", "Consistent usage across brand touchpoints"]
        }
    ]

    return (
        <section ref={containerRef} className="py-32 bg-[#05050a] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                    <div className="lg:w-1/3">
                        <div className="sticky top-32">
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white">
                                Everything your <br/> <span className="text-[#d3325c] font-serif italic normal-case">brand needs</span>
                            </h2>
                            <p className="text-gray-400 font-light text-lg mb-8">
                                A complete brand system is more than just a logo. We deliver comprehensive identity systems designed to scale with your business.
                            </p>
                        </div>
                    </div>
                    <div className="lg:w-2/3" ref={listRef}>
                        {services.map((service, idx) => (
                            <div key={idx} className="border-b border-white/10 py-10 first:pt-0 group hover:border-[#d3325c]/50 transition-colors duration-500">
                                <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight md:w-1/2 group-hover:text-[#f5b546] transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <ul className="md:w-1/2 space-y-3">
                                        {service.items.map((item, i) => (
                                            <li key={i} className="text-gray-400 font-light text-lg flex items-start gap-3">
                                                <span className="text-[#d3325c] mt-1">✦</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
