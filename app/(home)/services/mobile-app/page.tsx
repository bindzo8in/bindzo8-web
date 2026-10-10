import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";

import { NewHeroSection } from "./NewHeroSection";
import { ValueProposition } from "./ValueProposition";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ProcessSection } from "./ProcessSection";
import { TechStackSection } from "./TechStackSection";
import { CTASection } from "./CTASection";

export const metadata: Metadata = {
  title: "Mobile App Development Services",
  description: "Custom Android & iOS apps built for performance, security, and scalability. We turn your ideas into seamless digital experiences.",
  alternates: {
    canonical: "/services/mobile-app",
  },
};

const Page = () => {
  return (
    <main className="w-full font-kumbh bg-[#05050a] text-white selection:bg-[#d3325c] selection:text-white overflow-x-hidden">
      <JsonLd data={getServiceSchema("Mobile App Development", "Custom Android & iOS apps built for performance, security & scalability.")} />
      
      <NewHeroSection />
      <ValueProposition />
      <CapabilitiesSection />
      <ProcessSection />
      <TechStackSection />
      <CTASection />
      
    </main>
  );
};

export default Page;
