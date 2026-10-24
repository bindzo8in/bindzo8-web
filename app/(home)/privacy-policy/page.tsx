import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Bindzo 8 collects, uses, and protects information submitted through its website.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections: LegalSection[] = [
  {
    heading: "1. Information we collect",
    paragraphs: [
      "We collect information you choose to provide when you contact us, request a quote, or apply for a role. This may include your name, email address, phone number, location, selected services, project details, message, and information in a resume or other file you submit.",
      "When you browse the website, technical and usage information may also be collected, such as your device and browser details, pages viewed, and interactions with the site. Google Analytics may process this information when analytics is configured for the website.",
    ],
  },
  {
    heading: "2. How we use information",
    paragraphs: [
      "We use information for purposes such as:",
    ],
    list: [
      "Responding to enquiries and preparing or discussing requested services.",
      "Managing and responding to job applications.",
      "Operating, maintaining, protecting, and improving the website.",
      "Understanding website usage through analytics where enabled.",
      "Meeting legal obligations and handling disputes or security concerns.",
    ],
  },
  {
    heading: "3. How information is processed and shared",
    paragraphs: [
      "We use service providers to support the website and the requests you submit. Contact and quote enquiries are handled through Resend for email delivery. Resume files submitted with job applications are uploaded to Cloudinary for storage. Google Analytics may be used to understand website usage when configured.",
      "These providers process information as needed to provide their services and under their own applicable terms and privacy practices. We do not sell personal information. We may also disclose information when required by law or when reasonably necessary to protect our rights, users, or systems.",
    ],
  },
  {
    heading: "4. Cookies and analytics",
    paragraphs: [
      "Analytics tools may use cookies or similar technologies to distinguish visits and understand how the website is used. You can manage cookies through your browser settings. Blocking cookies may affect some site or analytics functionality. Where Google Analytics is enabled, its processing is also subject to Google’s privacy terms.",
    ],
  },
  {
    heading: "5. Retention",
    paragraphs: [
      "We keep information only for as long as it is reasonably needed for the purpose it was collected, including responding to your request, managing an application, maintaining records, and meeting legal obligations. Retention periods may differ depending on the type of information and the circumstances.",
    ],
  },
  {
    heading: "6. Security",
    paragraphs: [
      "We use reasonable measures intended to protect information handled through the website. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "7. Your choices and requests",
    paragraphs: [
      "Depending on the law that applies to you, you may have rights to request access to, correction of, or deletion of personal information, or to object to or restrict certain processing. You may also choose not to provide information, though we may then be unable to respond to an enquiry or process an application.",
      "To make a privacy-related request, contact us through the contact page. We may need to verify your identity and will respond in accordance with applicable law.",
    ],
  },
  {
    heading: "8. External websites",
    paragraphs: [
      "Our website may contain links to external websites and platforms. Their privacy policies and practices are independent of ours. Please review those policies before sharing information with them.",
    ],
  },
  {
    heading: "9. Children’s privacy",
    paragraphs: [
      "Our website and services are intended for businesses and job applicants, not children. Please do not submit a child’s personal information through the website.",
    ],
  },
  {
    heading: "10. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy when our practices or legal requirements change. The “Last updated” date at the top of this page indicates the latest revision. Please review this page periodically.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy describes how Bindzo 8 handles information collected through this website, including details you submit in enquiries, quote requests, and job applications."
      sections={sections}
    />
  );
}
