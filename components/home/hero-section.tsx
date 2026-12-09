import Link from "next/link";
import { Fragment } from "react";

const HEADING_WORDS = ["Crafting", "Digital", "Excellence"];

const DESCRIPTION =
  "We partner with ambitious businesses to build high-performance websites, custom software, and scalable marketing engines.";

export default function HomeHeroSection() {
  return (
    <section
      className="
        relative
        flex
        min-h-screen
        w-full
        items-center
        justify-center
        overflow-visible
        px-4
        py-24
        sm:px-6
      "
    >
      {/* ===== BACKGROUND (only here overflow hidden) ===== */}
      {/* <div className="absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            inset-0
            scale-105
            bg-cover
            bg-center
            bg-no-repeat
            blur-sm
          "
          style={{ backgroundImage: "url('/img/background.webp')" }}
        /> */}
      {/* ===== BACKGROUND ===== */}
      <div className="absolute inset-0 overflow-hidden bg-[#0B0F19]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(30,41,59,0.9) 0%, rgba(15,23,42,1) 55%, rgba(11,15,25,1) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* ===== CONTENT ===== */}
      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-6xl
          overflow-visible   /* <--- content wrapper */
          text-center
          text-white
        "
      >
        {/* Heading */}
        <h1
          className="
            perspective-[1000px]
            overflow-visible   /* <--- h1 */
            text-[clamp(2.75rem,15vw,3.25rem)]
            font-semibold
            leading-[1.2]
            tracking-normal
            sm:text-6xl
            sm:leading-[1.2]
            md:text-8xl
            lg:text-9xl
          "
          aria-label={HEADING_WORDS.join(" ")}
        >
          <span
            aria-hidden="true"
            className="
              flex
              flex-col
              items-center
              justify-center
              overflow-visible
              gap-1
              sm:flex-row
              sm:flex-wrap
              sm:gap-2
            "
          >
            {HEADING_WORDS.map((word, wordIndex) => (
              <Fragment key={word}>
              <span
                className="
                  relative
                  inline-block
                  overflow-visible   
                  whitespace-nowrap
                  px-2
                  py-1
                  sm:mr-2
                  sm:px-3
                  md:mr-3
                  md:px-4
                  
                "
              >
                <span
                  className={`inline-block ${
                    wordIndex === 0
                      ? "text-white"
                      : "bg-linear-to-r from-[#E7325C] to-[#EF8030] bg-clip-text text-transparent"
                  }`}
                >
                  {word}
                </span>
              </span>
              {wordIndex < HEADING_WORDS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            hero-description
            mx-auto
            mt-6
            max-w-[22rem]
            text-base
            leading-relaxed
            text-white/70
            sm:mt-7
            sm:max-w-2xl
            sm:text-lg
            md:mt-8
            md:max-w-3xl
            md:text-xl
            lg:max-w-4xl
            lg:text-3xl
          "
        >
          {DESCRIPTION}
        </p>

        {/* Buttons */}
        <div
          className="
            mt-8
            flex
            flex-col
            items-center
            justify-center
            gap-3
            sm:mt-9
            sm:flex-row
            sm:gap-4
            lg:mt-10
          "
        >
          <Link
            href="/contact"
            className="
              hero-button
              w-full
              max-w-[280px]
              rounded-full
              bg-primary
              px-7
              py-3.5
              text-sm
              font-medium
              text-primary-foreground
              transition
              hover:opacity-90
              sm:w-auto
              sm:px-8
              sm:py-4
              sm:text-base
            "
          >
            Start a Project
          </Link>

          <Link
            href="/portfolio"
            className="
              hero-button
              w-full
              max-w-[280px]
              rounded-full
              border
              border-white/20
              bg-white/5
              px-7
              py-3.5
              text-sm
              font-medium
              text-white
              backdrop-blur-sm
              transition
              hover:bg-white/10
              sm:w-auto
              sm:px-8
              sm:py-4
              sm:text-base
            "
          >
            Explore Our Work
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollArrow />
    </section>
  );
}

function ScrollArrow() {
  return (
    <div
      className="
        absolute
        bottom-4
        left-1/2
        z-20
        flex
        h-16
        w-12
        -translate-x-1/2
        items-start
        justify-center
        sm:bottom-6
        sm:h-20
        sm:w-14
        lg:bottom-8
        lg:h-24
        lg:w-16
      "
      aria-hidden="true"
    >
      <span className="scroll-chevron" />
      <span className="scroll-chevron" />
      <span className="scroll-chevron" />
    </div>
  );
}
