"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { PendingServiceFAQ } from "./pending-service-content";

export default function ServiceFAQAccordion({
  serviceTitle,
  faqs,
}: {
  serviceTitle: string;
  faqs: PendingServiceFAQ[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const headingId = `${serviceTitle.toLowerCase().replaceAll(" ", "-")}-faq-heading`;

  return (
    <section
      id="faqs"
      aria-labelledby={headingId}
      className="bg-[#05050a] px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div data-reveal className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#d3325c]">
            Frequently asked questions
          </p>
          <h2
            id={headingId}
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            {serviceTitle} questions, answered.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `${headingId}-answer-${index}`;
            const questionId = `${headingId}-question-${index}`;

            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenIndex((current) =>
                        current === index ? null : index,
                      )
                    }
                    className="flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left text-base font-medium text-white transition-colors hover:text-[#f06b8b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c] sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-5 pr-10 text-sm leading-7 text-white/65 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
