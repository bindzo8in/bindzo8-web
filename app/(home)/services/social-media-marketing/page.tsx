import { Metadata } from "next";
import { HeroSection } from "./hero-section";
import { StatsSection } from "./stats-section";
import { BrandsSection } from "./brands-section";
import { ServicesSection } from "./services-section";
import { CaseStudiesSection } from "./case-studies-section";
import { ProcessSection } from "./process-section";
import { TestimonialsSection } from "./testimonials-section";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";
import MotionProvider from "../../motion-provider";

export const metadata: Metadata = {
  title: "Social Media Management Services",
  description: "Transform your online presence with expert social media management. We craft engaging content, manage your community, and drive real engagement to boost your brand.",
  alternates: {
    canonical: "/services/social-media-marketing",
  },
};

const Page = () => {
  return (
    <MotionProvider>
      <main className="font-kumbh bg-black min-h-screen">
        <JsonLd data={getServiceSchema("Social Media Management", "Transform your online presence with expert social media management.")} />
        <HeroSection />
        <BrandsSection />
        <ProcessSection />
        <ServicesSection />
        <StatsSection />
        <CaseStudiesSection />
        <TestimonialsSection />
      </main>
    </MotionProvider>
  );
};

export default Page;