'use client'
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const ServicesSection = () => {
  const services = [
    {
      title: "Social Media Marketing (SMM)",
      desc: "We help businesses establish a strong, authentic presence across major social media platforms. Our data-driven approach ensures your brand connects with the right audience through engaging content, strategic campaigns, and consistent interaction.",
      image: "/digital_marketing_slide/seo.png"
    },
    {
      title: "SMM (Brand Identity)",
      desc: "World is connected through Social Media. We create a brand identity of your business in all social media and reach Potential Customers based on your preference to Increase Your Revenue.",
      image: "/digital_marketing_slide/smm.png"
    },
    {
      title: "PPC (Pay Per Click)",
      desc: "Ads which focused on targeted peoples boost traffic, increased sales, Brand Recognition of your business with a cost-effective method (Only pay for the clicks)",
      image: "/digital_marketing_slide/ppc.png"
    },
    {
      title: "e-Mail Marketing",
      desc: "Email marketing is about building relationships. A cost-effective way of Advertising your Business with Crispy Contents.",
      image: "/digital_marketing_slide/email.png"
    },
    {
      title: "SMS Marketing",
      desc: "Mobile is a lot closer than any other in this digital world. Meet your customers in a More Accessible Way and get enquiries for your business.",
      image: "/digital_marketing_slide/sms.png"
    },
    {
      title: "WhatsApp Marketing",
      desc: "No one has time to read a newspaper or a signboard or a flyer in this busy world. But everyone is using WhatsApp. The best way to reach your Potential Customers.",
      image: "/digital_marketing_slide/whatsapp.png"
    }
  ];

  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(".service-header-text", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
    );

    tl.fromTo(".service-card", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.2)" },
      "-=0.4"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-[#0a0a0a] py-24 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16 overflow-hidden">
          <div className="max-w-2xl">
            <p className="service-header-text text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">OUR SERVICES</p>
            <h2 className="service-header-text text-4xl md:text-5xl font-bold leading-tight">Comprehensive Digital <br/> Marketing Solutions</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <div key={idx} className="service-card bg-[#111111] border border-white/5 p-8 rounded-2xl lg:hover:border-[#f97316]/50 lg:hover:bg-[#151515] active:border-[#f97316]/50 active:bg-[#151515] transition-all group flex flex-col justify-between">
              <div>
                <div className="w-full h-40 relative rounded-xl overflow-hidden mb-6 bg-black">
                  <Image 
                    src={svc.image} 
                    alt={svc.title} 
                    fill 
                    className="object-contain opacity-80 lg:group-hover:scale-105 lg:group-hover:opacity-100 active:scale-105 active:opacity-100 transition-all duration-500" 
                  />
                </div>
                <h3 className="text-xl font-bold mb-3">{svc.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
