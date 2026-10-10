import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";
import { HeroSection } from "./hero-section";
import { IntroSection } from "./components/intro-section";
import { ServicesSection } from "./components/services-section";
import { BenefitsSection } from "./components/benefits-section";
import { ProcessSection } from "./components/process-section";
import { WhyChooseSection } from "./components/why-choose-section";
import { CTASection } from "./components/cta-section";

export const metadata: Metadata = {
  title: "SEO - Search Engine Optimization",
  description: "Proven SEO strategies to improve visibility, rank higher on Google, and grow your business organically through data-driven optimization.",
  alternates: {
    canonical: "/services/seo",
  },
};

const Page = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden font-kumbh bg-[#05050a]">
      <JsonLd data={getServiceSchema("SEO (Search Engine Optimization)", "Proven SEO strategies that improve visibility and grow your business organically.")} />
      
      <HeroSection heading="SEO (Search Engine Optimization)" subHeading="Proven SEO strategies that improve visibility and grow your business organically." />
      
      <IntroSection />
      <ServicesSection />
      <BenefitsSection />
      <ProcessSection />
      <WhyChooseSection />
      <CTASection />
      
    </main>
  );
};

export default Page;