import { HeroSection } from "./hero-section";
import { IntroSection } from "./components/intro-section";
import { ServicesSection } from "./components/services-section";
import { BenefitsSection } from "./components/benefits-section";
import { ProcessSection } from "./components/process-section";
import { TechStackSection } from "./components/tech-stack-section";
import { FeaturesSection } from "./components/features-section";
import { ResponsiveShowcaseSection } from "./components/responsive-showcase-section";
import { PortfolioSection } from "./components/portfolio-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { FAQSection } from "./components/faq-section";
import { CTASection } from "./components/cta-section";
import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";

export const metadata: Metadata = {
  title: "Website Development Services",
  description: "High-performance websites designed to convert. We build fast, responsive, and visually appealing websites engineered for seamless user experiences.",
  alternates: {
    canonical: "/services/website-development",
  },
};

const Page = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden font-kumbh bg-black">
      <JsonLd data={getServiceSchema("Website Development", "High-performance websites designed to convert visitors into customers.")} />
      <HeroSection />
      
      <IntroSection />
      <ServicesSection />
      <BenefitsSection />
      <ProcessSection />
      <TechStackSection />
      <FeaturesSection />
      <ResponsiveShowcaseSection />
      <PortfolioSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      
    </main>
  );
};

export default Page;