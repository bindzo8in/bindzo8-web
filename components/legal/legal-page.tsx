import Link from "next/link";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

type LegalPageProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalPage({
  title,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#05050a] px-5 pb-24 pt-32 font-kumbh text-white sm:px-8 sm:pt-40">
      <article className="mx-auto max-w-4xl">
        <header className="mb-12 border-b border-white/10 pb-10 sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#d3325c]">
            Bindzo 8
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            {intro}
          </p>
          <p className="mt-5 text-xs uppercase tracking-wider text-white/40">
            Last updated: October 23, 2026
          </p>
        </header>

        <div className="space-y-10 sm:space-y-12">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="list-disc space-y-2 pl-6">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Questions?</h2>
          <p className="mt-3 text-sm leading-7 text-white/65 sm:text-base">
            For questions about this page or our services, please get in touch
            through our contact page.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#d3325c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b9274d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
          >
            Contact us
          </Link>
        </div>
      </article>
    </main>
  );
}
