"use client"

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export const FAQSection = () => {
    const [openIdx, setOpenIdx] = useState<number | null>(0)

    const faqs = [
        {
            q: "What does a branding project include?",
            a: "A standard branding project typically includes brand strategy (positioning, messaging), primary and secondary logo design, a complete visual identity system (color palettes, typography), and brand guidelines. We can also add collateral like packaging or business cards based on your needs."
        },
        {
            q: "How does the branding process work?",
            a: "We start with a discovery phase to understand your business and market. Then we move into defining the strategy, followed by the design phase where we explore visual concepts. After presenting concepts, we refine the chosen direction based on your feedback before delivering the final assets."
        },
        {
            q: "Can an existing brand identity be refreshed?",
            a: "Yes. We often work with established businesses that need a brand refresh to modernize their look, appeal to a new demographic, or reflect a shift in their business strategy while retaining their core heritage."
        },
        {
            q: "Can packaging and digital assets be included?",
            a: "Absolutely. Brand identity isn't just a logo—it's how the brand lives in the real world. We can design packaging, social media templates, website concepts, and marketing collateral as part of a comprehensive branding package."
        },
        {
            q: "What files are provided after project completion?",
            a: "You will receive all production-ready files in appropriate formats (AI, EPS, SVG, PNG, JPG), categorized for print and digital use. You will also receive a comprehensive Brand Guidelines PDF detailing how to use the assets correctly."
        },
        {
            q: "How can a branding project be started?",
            a: "You can start by contacting us through our enquiry form. We'll set up an initial consultation call to discuss your goals, timeline, and budget, after which we'll provide a custom proposal."
        }
    ]

    return (
        <section className="py-32 bg-[#05050a] border-t border-white/5">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white text-balance">
                        Frequently Asked <span className="text-[#d3325c] font-serif italic normal-case">Questions</span>
                    </h2>
                    <p className="text-gray-400 font-light text-lg">
                        Everything you need to know about our branding process.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div 
                            key={idx} 
                            className={`border border-white/10 bg-white/5 rounded-sm transition-all duration-300 ${openIdx === idx ? 'border-[#d3325c]/30 shadow-[0_0_20px_rgba(211,50,92,0.05)]' : 'hover:border-white/20'}`}
                        >
                            <button 
                                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                                className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none"
                            >
                                <span className="text-lg font-bold text-white tracking-wide pr-8">{faq.q}</span>
                                <ChevronDown className={`w-5 h-5 text-[#d3325c] transition-transform duration-300 flex-shrink-0 ${openIdx === idx ? 'rotate-180' : ''}`} />
                            </button>
                            <div 
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIdx === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="px-6 pb-6 pt-2 text-gray-400 font-light leading-relaxed">
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
