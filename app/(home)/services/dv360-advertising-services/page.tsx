import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getFAQSchema, getServiceSchema } from "@/components/seo/Schemas";
import DV360PageMotion from "./components/page-motion";
import DV360PageSections, {
  DV360FinalCTASection,
} from "./components/page-sections";
import DV360FAQAccordion from "./components/faq-accordion";
import { dv360Faqs } from "./components/faq-data";

const pageTitle = "DV360 Advertising Services in India | Bindzo8";
const pageDescription =
  "Plan, manage and optimize programmatic display and video advertising with DV360 services in India. Discuss audience strategy, campaign setup, measurement and reporting.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  keywords: [
    "DV360 advertising services in India",
    "Google Display & Video 360 services",
    "Programmatic advertising agency India",
    "DV360 campaign management",
    "Programmatic display advertising",
    "Programmatic video advertising",
  ],
  alternates: {
    canonical: "/services/dv360-advertising-services",
  },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    url: "/services/dv360-advertising-services",
    siteName: "Bindzo 8",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Bindzo 8 DV360 advertising services",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function DV360AdvertisingServicesPage() {
  return (
    <DV360PageMotion>
      <main className="min-h-screen overflow-hidden bg-[#05050a] font-kumbh text-white selection:bg-[#d3325c] selection:text-white">
        <JsonLd
          data={getServiceSchema(
            "DV360 Advertising Services",
            "Programmatic display and video campaign planning, setup, management, optimization, and reporting for Indian businesses.",
          )}
        />
        <JsonLd data={getFAQSchema(dv360Faqs)} />
        <DV360PageSections />
        <DV360FAQAccordion faqs={dv360Faqs} />
        <DV360FinalCTASection />
      </main>
    </DV360PageMotion>
  );
}
