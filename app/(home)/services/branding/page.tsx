import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";
import { HeroSection } from "./components/hero-section";
import { ShowcaseSection } from "./components/showcase-section";
import { ServicesSection } from "./components/services-section";
import { ProcessSection } from "./components/process-section";
import { ProjectsSection } from "./components/projects-section";
import { BeforeAfterSection } from "./components/before-after-section";
import { WhyChooseSection } from "./components/why-choose-section";
import { FAQSection } from "./components/faq-section";
import { CTASection } from "./components/cta-section";

export const metadata: Metadata = {
  title: "Branding Services - Make Your Brand Impossible to Ignore",
  description: "Premium brand strategy, visual identity, and packaging design agency. We build distinctive brands that connect with people and stand out in competitive markets.",
  alternates: {
    canonical: "/services/branding",
  },
};

const Page = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden font-kumbh bg-[#05050a] text-white">
      <JsonLd data={getServiceSchema("Branding Services", "Premium brand strategy, visual identity, and packaging design.")} />
      
      <HeroSection />
      <ShowcaseSection />
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
      <BeforeAfterSection />
      <WhyChooseSection />
      <FAQSection />
      <CTASection />
      
    </main>
  );
};

export default Page;
