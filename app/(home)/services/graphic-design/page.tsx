import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";
import { HeroSection } from "../design-solutions/components/hero-section";
import { CapabilitiesSection } from "../design-solutions/components/capabilities-section";
import { TouchpointsSection } from "../design-solutions/components/touchpoints-section";
import { ShowcaseSection } from "../design-solutions/components/showcase-section";
import { ProcessSection } from "../design-solutions/components/process-section";
import { PortfolioSection } from "../design-solutions/components/portfolio-section";
import { WhyChooseSection } from "../design-solutions/components/why-choose-section";
import { FAQSection } from "../design-solutions/components/faq-section";
import { EnquiryFormSection } from "../design-solutions/components/enquiry-form-section";
import { CTASection } from "../design-solutions/components/cta-section";

export const metadata: Metadata = {
  title: "Design Solutions & Graphic Design Agency | Bindzo 8",
  description:
    "We don't just design. We make ideas impossible to ignore. Strategic brand identity, retail packaging, social media creative systems, and high-impact digital design.",
  alternates: {
    canonical: "/services/graphic-design",
  },
  openGraph: {
    title: "Design Solutions & Graphic Design Agency | Bindzo 8",
    description:
      "Transform your ideas into impossible-to-ignore visuals. From brand identities and packaging to digital creatives, we craft purposeful design solutions.",
    url: "/services/graphic-design",
    siteName: "Bindzo 8",
    type: "website",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Bindzo 8 graphic design and creative services",
      },
    ],
  },
};

const GraphicDesignPage = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden font-kumbh bg-[#05050a] text-white selection:bg-[#E7325C] selection:text-white">
      <JsonLd
        data={getServiceSchema(
          "Design Solutions & Graphic Design",
          "Comprehensive creative design services including brand identity, packaging design, social media content, and digital graphics."
        )}
      />

      {/* Section 01: Creative Hero (Centerpiece hand + 5 3D floating tool assets) */}
      <HeroSection />

      {/* Section 02: Creative Capabilities (9 core disciplines) */}
      <CapabilitiesSection />

      {/* Section 03: Design Across Touchpoints (Physical & Digital Architecture) */}
      <TouchpointsSection />

      {/* Section 04: Interactive Design Showcase */}
      <ShowcaseSection />

      {/* Section 05: 5-Stage Design Process */}
      <ProcessSection />

      {/* Section 06: Selected Work / Filterable Portfolio */}
      <PortfolioSection />

      {/* Section 07: Why Design Hub (Strategic Pillars) */}
      <WhyChooseSection />

      {/* Section 08: Frequently Asked Questions */}
      <FAQSection />

      {/* Section 09: Full Project Enquiry Multi-Step Form */}
      <EnquiryFormSection />

      {/* Section 10: Final Creative CTA */}
      <CTASection />
    </main>
  );
};

export default GraphicDesignPage;