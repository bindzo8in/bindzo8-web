import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getFAQSchema, getServiceSchema } from "@/components/seo/Schemas";
import EcommercePageMotion from "./components/page-motion";
import EcommercePageSections from "./components/page-sections";
import FAQAccordion from "./components/faq-accordion";
import { ecommerceFaqs } from "./components/faq-data";

const pageTitle = "Ecommerce Website Development Services in India | Bindzo8";
const pageDescription =
  "Ecommerce website development services for growing businesses. Build custom online stores with responsive design, payment integration, product management, SEO, and shipping solutions.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: "/services/ecommerce-website-development-services",
  },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    url: "/services/ecommerce-website-development-services",
    siteName: "Bindzo 8",
    images: [
      {
        url: "/images/ecommerce/yassh-organics.webp",
        alt: "Yash Organics ecommerce website developed by Bindzo8",
      },
      {
        url: "/images/ecommerce/doctor-mattresses.webp",
        alt: "Doctor Mattresses ecommerce website developed by Bindzo8",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/ecommerce/yassh-organics.webp"],
  },
};

export default function EcommerceWebsiteDevelopmentPage() {
  return (
    <EcommercePageMotion>
      <main className="overflow-hidden bg-[#05050a] font-kumbh text-white selection:bg-[#d3325c] selection:text-white">
        <JsonLd
          data={getServiceSchema(
            "Ecommerce Website Development",
            "Ecommerce website design and development for growing businesses, including storefronts, product management, checkout, integrations, and technical SEO.",
          )}
        />
        <JsonLd data={getFAQSchema(ecommerceFaqs)} />
        <EcommercePageSections />
        <FAQAccordion faqs={ecommerceFaqs} />
      </main>
    </EcommercePageMotion>
  );
}
