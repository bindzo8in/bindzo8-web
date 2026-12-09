import { Fragment } from "react";
import AnimatedHomeSection from "@/components/home/animated-home-section";

/* =========================================================
   WORD REVEAL — quote text
========================================================= */

function WordReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="testimonial-word inline-block will-change-transform">
            {word}
          </span>
          {index < words.length - 1 && "\u00A0"}
        </Fragment>
      ))}
    </span>
  );
}

/* =========================================================
   HEADING REVEAL — masked word-by-word, last word gradient
========================================================= */

function HeadingReveal({
  text,
  wordClassName = "",
}: {
  text: string;
  wordClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <span>
      {words.map((word, index) => {
        const isLast = index === words.length - 1;
        return (
          <Fragment key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden align-top pb-[0.15em] -mb-[0.15em]">
              <span
                className={`inline-block ${wordClassName} ${
                  isLast
                    ? "bg-gradient-to-r from-[#E7325C] to-[#EF8030] bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </span>
  );
}

/* =========================================================
   COMPONENT
========================================================= */

export default function TestimonialSection({
  testimonials,
}: {
  testimonials: 
    {
      content: string;
      position: string | null;
      id: string;
      author: string;
    }[]
  ;
}) {
  const testimonialsData = testimonials;

  return (
    <AnimatedHomeSection
      animation="testimonials"
      animationVersion={testimonialsData.length}
      id="home-testimonials"
      className="relative w-full overflow-hidden bg-black text-white"
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div
        className="
          mx-auto
          w-full
          max-w-7xl
          px-6
          pt-24
          md:px-8
          md:pt-32
          lg:px-16
          lg:pt-40
          xl:px-32
        "
      >
        <div className="border-b border-white/10 pb-8">
          {/* Meta bar */}
          <div className="flex items-center justify-between pb-6">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span
                className="
                  testimonial-heading-label
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-white/50
                "
              >
                Client Stories
              </span>
            </div>
            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.2em]
                text-white
              "
            >
              {String(testimonialsData.length).padStart(2, "0")} Voices
            </span>
          </div>

          {/* Big heading */}
          <h2
            className="
              max-w-5xl
              text-[clamp(4rem,8vw,8rem)]
              font-medium
              leading-[0.84]
              tracking-[-0.065em]
            "
          >
            <HeadingReveal
              text="Voices behind the work."
              wordClassName="testimonial-heading-word"
            />
          </h2>
        </div>
      </div>

      {/* =====================================================
          TESTIMONIALS — stacked, each reveals on scroll
      ===================================================== */}

      <div
        className="
          mx-auto
          w-full
          max-w-7xl
          px-6
          pb-24
          md:px-8
          md:pb-32
          lg:px-16
          lg:pb-40
          xl:px-32
        "
      >
        {testimonialsData.map((testimonial, index) => (
          <article
            key={testimonial.author}
            className="testimonial-card border-b border-white/10 py-14 md:py-20 lg:py-24"
          >
            {/* Top line reveal */}
            <div className="testimonial-line mb-10 h-px w-16 bg-primary" />

            <div
              className="
                grid
                grid-cols-1
                gap-8
                lg:grid-cols-[3rem_1fr]
                lg:gap-16
              "
            >
              {/* Index number */}
              <span
                className="
                  testimonial-number
                  pt-1
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-white/70
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="flex flex-col gap-10 lg:gap-14">
                {/* Quote */}
                <blockquote
                  className="
                    text-xl
                    font-medium
                    leading-[1.4]
                    tracking-[-0.02em]
                    text-white
                    sm:text-2xl
                    md:text-3xl
                    lg:text-4xl
                  "
                >
                  <WordReveal text={`"${testimonial.content}"`} />
                </blockquote>

                {/* Person */}
                <div className="testimonial-person flex items-center gap-5">
                  {/* Accent dot */}
                  <span className="h-8 w-px bg-primary/60 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-white">
                      {testimonial.author}
                    </p>
                    <p className="testimonial-meta mt-1 text-xs text-white/70">
                      {testimonial.position}
                      {testimonial.position && ` — ${testimonial.position}`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AnimatedHomeSection>
  );
}
