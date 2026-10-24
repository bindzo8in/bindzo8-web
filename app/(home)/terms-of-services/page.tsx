import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions for using the Bindzo 8 website and services.",
  alternates: {
    canonical: "/terms-of-services",
  },
};

const sections: LegalSection[] = [
  {
    heading: "1. About these terms",
    paragraphs: [
      "These terms apply to your access to and use of the Bindzo 8 website. By using the website, you agree to these terms. If you do not agree, please do not use the website.",
      "References to “we”, “us” or “our” mean Bindzo 8. These website terms are separate from any proposal, statement of work, or service agreement we may enter into with a client. If a signed or otherwise agreed service document conflicts with these terms, that document governs the services it covers.",
    ],
  },
  {
    heading: "2. Website use",
    paragraphs: [
      "You may use this website for lawful purposes and in a way that does not disrupt the website or prevent others from using it. You must not attempt to gain unauthorized access to the website, its systems, or its data, or introduce malicious code.",
      "You are responsible for ensuring that information you submit through the website is accurate and that you are entitled to share it with us.",
    ],
  },
  {
    heading: "3. Information and services",
    paragraphs: [
      "Website content is provided for general information about our capabilities. It is not a binding offer, project estimate, or guarantee of a particular result. Scope, pricing, timing, deliverables, and acceptance criteria for a project are confirmed separately in writing.",
      "Any examples, timelines, or descriptions on the website are illustrative and may not apply to every project. We may update website content as our services change.",
    ],
  },
  {
    heading: "4. Intellectual property",
    paragraphs: [
      "Unless stated otherwise, website text, graphics, branding, and other materials are owned by or licensed to Bindzo 8 and are protected by applicable intellectual-property laws. You may view and use them for personal, non-commercial reference.",
      "You must not reproduce, distribute, modify, or commercially exploit website materials without our prior written permission. Ownership and permitted use of materials created for a client are governed by the applicable project agreement.",
    ],
  },
  {
    heading: "5. Submissions and communications",
    paragraphs: [
      "When you send us a message, project enquiry, or job application, you authorize us to use the information you provide to respond to that request and to handle it as described in our Privacy Policy.",
      "Do not submit confidential or sensitive information through the website unless it is necessary for your enquiry and you are comfortable sharing it through the available channels.",
    ],
  },
  {
    heading: "6. Third-party services and links",
    paragraphs: [
      "The website may link to third-party websites or services. Those services are operated independently and are subject to their own terms and privacy practices. We do not control or endorse third-party content and are not responsible for their availability or actions.",
    ],
  },
  {
    heading: "7. Availability and disclaimers",
    paragraphs: [
      "We aim to keep the website available and current, but do not guarantee uninterrupted access, error-free operation, or that all content will always be complete or up to date. We may modify, suspend, or discontinue website features.",
      "To the extent permitted by law, the website and its content are provided on an “as is” and “as available” basis without warranties not expressly stated in a written agreement.",
    ],
  },
  {
    heading: "8. Limitation of liability",
    paragraphs: [
      "To the extent permitted by applicable law, Bindzo 8 is not liable for indirect or consequential loss arising from your use of, or inability to use, this website. Nothing in these terms excludes liability that cannot lawfully be excluded or limited.",
    ],
  },
  {
    heading: "9. Changes and governing law",
    paragraphs: [
      "We may revise these terms by publishing an updated version on this page. The “Last updated” date indicates when this page was most recently revised. Your continued use of the website after a revision means you accept the updated terms.",
      "These terms are governed by the laws applicable in India, without limiting any rights that cannot be waived under applicable law.",
    ],
  },
];

export default function TermsOfServicesPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="Please read these terms before using our website. They explain the basic conditions for accessing Bindzo 8’s online content and contacting us about our services."
      sections={sections}
    />
  );
}
