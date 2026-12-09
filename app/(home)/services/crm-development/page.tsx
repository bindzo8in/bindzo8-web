import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getFAQSchema, getServiceSchema } from "@/components/seo/Schemas";
import CRMServicePage from "./crm-service-page";
import { crmFaqs } from "./faq-content";

export const metadata: Metadata = {
  title: "Custom CRM Development Services | Bindzo 8",
  description:
    "Build a custom CRM with lead management, sales pipelines, customer workflows, invoicing, attendance, analytics, and business system integrations tailored to your requirements.",
  alternates: {
    canonical: "/services/crm-development",
  },
  openGraph: {
    type: "website",
    title: "Custom CRM Development Services | Bindzo 8",
    siteName: "Bindzo 8",
    description:
      "Build a custom CRM around your customer workflows, sales process, team, and business systems.",
    url: "/services/crm-development",
    images: [
      {
        url: "/images/crm/crm-dashboard.webp",
        alt: "Bindzo 8 CRM dashboard screenshot",
      },
    ],
  },
};

export default function CRMDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema(
          "Custom CRM Development",
          "Custom CRM development for customer workflows, sales pipelines, invoicing, team operations, analytics, and business system integrations.",
        )}
      />
      <JsonLd data={getFAQSchema(crmFaqs)} />
      <CRMServicePage />
    </>
  );
}
