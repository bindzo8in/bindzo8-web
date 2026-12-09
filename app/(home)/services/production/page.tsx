import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getFAQSchema, getServiceSchema } from "@/components/seo/Schemas";
import ProductionServicePage from "./production-service-page";

export const metadata: Metadata = {
  title: "Production Services | Bindzo 8",
  description:
    "Production services for product photography, commercial video, model shoots, podcasts, studio content, and on-location filming.",
  alternates: {
    canonical: "/services/production",
  },
  openGraph: {
    type: "website",
    title: "Production Services | Bindzo 8",
    description:
      "Plan product photography, commercial video, model shoots, podcast content, and on-location production with Bindzo 8.",
    url: "/services/production",
    siteName: "Bindzo 8",
    images: [
      {
        url: "/img/services/product-shooting.webp",
        alt: "Production services for product photography and video",
      },
    ],
  },
};

const faqs = [
  {
    question: "What production services can I request?",
    answer:
      "Depending on your brief, production can include product photography, commercial video, model and lifestyle shoots, podcast or interview recording, studio shoots, and on-location filming.",
  },
  {
    question: "Can you create both photography and video?",
    answer:
      "Yes. A project can focus on photography, video, or a combination, with deliverables agreed around the intended channels and creative brief.",
  },
  {
    question: "Do you help with concepts, scripts, and shot lists?",
    answer:
      "We can discuss creative direction and pre-production needs such as concepts, scripts, shot lists, styling, talent, and locations during project planning.",
  },
  {
    question: "Can production content be made for ads and social media?",
    answer:
      "Yes. The intended platforms, aspect ratios, lengths, and deliverable formats can be included in the brief before production begins.",
  },
  {
    question: "Can you film at our location?",
    answer:
      "On-location filming can be discussed based on the project, location, access, schedule, and production requirements.",
  },
  {
    question: "How long does a production project take?",
    answer:
      "Timing depends on planning, product or talent availability, locations, shoot complexity, review rounds, and editing requirements. A schedule can be proposed once the brief is understood.",
  },
];

export default function ProductionPage() {
  return (
    <>
      <JsonLd
        data={getServiceSchema(
          "Production Services",
          "Production services for product photography, commercial video, model shoots, podcast content, studio shoots, and on-location filming.",
        )}
      />
      <JsonLd data={getFAQSchema(faqs)} />
      <ProductionServicePage faqs={faqs} />
    </>
  );
}
