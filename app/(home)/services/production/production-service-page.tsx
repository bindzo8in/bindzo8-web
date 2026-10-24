"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  Clapperboard,
  MapPin,
  Mic2,
  Package,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import ServicePageMotion from "../components/service-page-motion";

type ProductionFAQ = {
  question: string;
  answer: string;
};

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
}[] = [
  {
    title: "Product shooting",
    description:
      "Create clear catalogue, detail, and styled product visuals for ecommerce listings, retail, and campaigns.",
    icon: Package,
    deliverables: [
      "Catalogue and ecommerce photography",
      "Product details and packaging images",
      "Lifestyle product scenes",
    ],
  },
  {
    title: "Ad shooting",
    description:
      "Plan and produce commercial photography or video shaped around your brand, audience, and campaign channels.",
    icon: Clapperboard,
    deliverables: [
      "Commercial video and brand films",
      "Campaign photography",
      "Platform-ready creative formats",
    ],
  },
  {
    title: "Model shooting",
    description:
      "Create people-led fashion, apparel, and lifestyle content with styling and direction aligned to the brief.",
    icon: Sparkles,
    deliverables: [
      "Fashion and apparel imagery",
      "Lifestyle campaign content",
      "Talent and styling coordination",
    ],
  },
  {
    title: "Podcast & interview production",
    description:
      "Capture conversations and branded spoken content for podcasts, interviews, and business communications.",
    icon: Mic2,
    deliverables: [
      "Podcast and interview recording",
      "Video and audio post-production",
      "Edited content for social channels",
    ],
  },
  {
    title: "Studio shoot",
    description:
      "Create controlled studio photography and video for product, portrait, campaign, or branded content.",
    icon: Camera,
    deliverables: [
      "Studio product and portrait shoots",
      "Creative set and backdrop planning",
      "Photography and video capture",
    ],
  },
  {
    title: "On-location production",
    description:
      "Plan location-based shoots around the setting, people, schedule, and story your production needs.",
    icon: MapPin,
    deliverables: [
      "Location and schedule planning",
      "Business and workplace content",
      "Event and location-based filming",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Brief & goals",
    description:
      "Align on audience, story, channels, deliverables, and what the production needs to communicate.",
  },
  {
    number: "02",
    title: "Pre-production",
    description:
      "Plan concepts, scripts, shot lists, products, talent, styling, locations, and schedule as needed.",
  },
  {
    number: "03",
    title: "Production",
    description:
      "Capture the agreed photography and video with a focused plan for the people, products, and setting.",
  },
  {
    number: "04",
    title: "Edit & delivery",
    description:
      "Review selections and prepare approved assets in the agreed formats for their intended channels.",
  },
];

const projectTypes = [
  "Ecommerce and product catalogues",
  "Brand and campaign storytelling",
  "Social and digital advertising",
  "Podcasts and business interviews",
  "Fashion and lifestyle content",
  "Workplace, event, and location filming",
];

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <div
      data-reveal
      className={`mb-10 max-w-3xl sm:mb-14 ${
        centered ? "mx-auto text-center" : ""
      }`}
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#f06b8b]">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
        {description}
      </p>
    </div>
  );
}

export default function ProductionServicePage({
  faqs,
}: {
  faqs: ProductionFAQ[];
}) {
  return (
    <ServicePageMotion>
      <main className="overflow-hidden bg-[#08080c] font-kumbh text-white selection:bg-[#d3325c] selection:text-white">
        <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-36 md:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_35%,rgba(211,50,92,0.18),transparent_38%),radial-gradient(ellipse_at_8%_85%,rgba(245,181,70,0.06),transparent_28%)]"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-12 xl:grid-cols-[0.88fr_1.12fr] xl:gap-12">
            <div className="max-w-2xl">
              <p
                data-hero-item
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d3325c]/25 bg-[#d3325c]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#f06b8b]"
              >
                Photography · Video · Production
              </p>
              <h1
                data-hero-item
                className="text-balance text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                Production that brings your brand{" "}
                <span className="text-[#f06b8b]">into focus.</span>
              </h1>
              <p
                data-hero-item
                className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
              >
                From product photography and commercial video to model shoots,
                podcasts, and on-location filming, create visual content with a
                clear purpose and a plan for where it will be used.
              </p>
              <div
                data-hero-item
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
                >
                  Plan a production
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="#production-services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c]/70 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
                >
                  Explore production
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
              <ul
                data-hero-item
                className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/65"
              >
                {[
                  "Photography and video",
                  "Creative planning",
                  "Content for your channels",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[#f5b546]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div data-hero-visual className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-full bg-[#d3325c]/15 blur-3xl sm:-inset-12"
              />
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#111116] p-3 shadow-2xl shadow-black/40 sm:p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-black sm:aspect-video">
                  <Image
                    src="/images/services/production/product-shooting-hero.webp"
                    alt="Photographer capturing a mattress in a product photography studio"
                    fill
                    priority
                    sizes="(max-width: 1280px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 pt-16 sm:p-6 sm:pt-20">
                    <span className="inline-flex rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur">
                      On-location production
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f06b8b]">
                      Production services
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      From first concept to final delivery
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
                    Built around your brief
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0c0c10] px-5 py-5 sm:px-8">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Product", icon: Package },
              { label: "Commercial", icon: Clapperboard },
              { label: "Model", icon: Sparkles },
              { label: "Podcast", icon: Mic2 },
              { label: "Studio", icon: Camera },
              { label: "On-location", icon: MapPin },
            ].map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 text-xs font-medium text-white/75 sm:text-sm lg:border-0 lg:bg-transparent"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-[#f06b8b]" />
                {label}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="studio-setup-heading"
          className="relative isolate overflow-hidden bg-[#f2f1ed] px-5 py-20 text-[#17171b] sm:px-8 md:py-28"
        >
          <p
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-24 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(5rem,15vw,13rem)] font-black uppercase leading-none tracking-[-0.09em] text-black/[0.035]"
          >
            Studio setup
          </p>
          <div className="relative mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#c42b55]">
                The scene behind the story
              </p>
              <h2
                id="studio-setup-heading"
                className="text-balance text-3xl font-bold leading-tight tracking-tight text-[#17171b] sm:text-4xl md:text-5xl"
              >
                Our Studio Setup, Shaped Around Your Story.
              </h2>
              <p className="mt-4 text-base leading-7 text-[#55545b] sm:text-lg sm:leading-8">
                From product lighting to interview framing, each setup is
                planned around what you need to capture. Studio space and
                equipment are confirmed for each project.
              </p>
            </div>

            <div className="grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
              <article className="overflow-hidden rounded-[1.5rem] border border-black/[0.07] bg-white p-3 shadow-[0_18px_50px_rgba(25,20,15,0.08)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-[#e8e5df]">
                  <Image
                    src="/images/services/production/product-shoot.jpg"
                    alt="Photographer capturing a product in a studio setup"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#27262b]">
                    Product & catalogue
                  </span>
                </div>
                <div className="px-3 pb-3 pt-4">
                  <h3 className="text-lg font-bold text-[#17171b]">
                    Lighting that brings out the details.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#626168]">
                    Backgrounds, light, and angles are planned around the
                    product and its intended use.
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#17171b] p-3 text-white shadow-[0_18px_50px_rgba(25,20,15,0.14)] sm:mt-12 xl:mt-16">
                <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[1.1rem] bg-[#17171b] p-5 sm:p-6">
                  <Image
                    src="/images/services/production/podcast-studio.jpg"
                    alt="Microphone and acoustic treatment in a podcast recording room"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-75"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/20 to-black/20"
                  />
                  <span className="relative z-10 self-start rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    Podcast & interview
                  </span>
                  <p className="relative z-10 max-w-[14rem] text-sm font-semibold leading-6 text-white">
                    Thoughtful framing for conversations worth hearing.
                  </p>
                </div>
                <div className="px-3 pb-3 pt-4">
                  <h3 className="text-lg font-bold">
                    Make room for the conversation.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Format, guest, and publishing needs guide the planned
                    interview or podcast setup.
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-[1.5rem] border border-black/[0.07] bg-white p-3 shadow-[0_18px_50px_rgba(25,20,15,0.08)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-[#d8dce0]">
                  <Image
                    src="/images/services/production/studio-lighting.jpg"
                    alt="Studio lighting equipment arranged for a production shoot"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#27262b]">
                    Studio lighting
                  </span>
                </div>
                <div className="px-3 pb-3 pt-4">
                  <h3 className="text-lg font-bold text-[#17171b]">
                    Set the scene with light.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#626168]">
                    Lighting and set details are planned to give each shot the
                    right atmosphere and focus.
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-[1.5rem] border border-black/[0.07] bg-white p-3 shadow-[0_18px_50px_rgba(25,20,15,0.08)] sm:mt-12 xl:mt-16">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-[#33261d]">
                  <Image
                    src="/images/services/production/studio-interview-set.png"
                    alt="Warm studio interview setup with chairs, microphones, and softbox lighting"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#27262b]">
                    Interview set
                  </span>
                </div>
                <div className="px-3 pb-3 pt-4">
                  <h3 className="text-lg font-bold text-[#17171b]">
                    A comfortable space for every conversation.
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#626168]">
                    Seating, microphones, and lighting come together for a
                    welcoming interview setup.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          id="production-services"
          className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Production services"
              title="One Production Partner. Multiple Ways to Tell Your Story."
              description="Choose a focused shoot or bring several formats together. We shape the production around your brief, audience, and intended use."
              centered
            />
            <div
              data-reveal-group
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {services.map(({ title, description, icon: Icon, deliverables }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-white/10 bg-[#111116] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d3325c]/45 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d3325c]/20 bg-[#d3325c]/10 text-[#f06b8b]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f06b8b]"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-sm leading-6 text-white/70"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-4 w-4 shrink-0 text-[#f5b546]"
                        />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0b0b10] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Made for real-world content needs"
                title="Create Once. Deliver for the Places Your Audience Finds You."
                description="Production planning considers where each asset will appear, what it needs to communicate, and how it can fit into a consistent brand experience."
              />
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#f06b8b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
              >
                Discuss your production brief
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
            <div
              data-reveal-group
              className="grid gap-3 sm:grid-cols-2"
            >
              {projectTypes.map((type, index) => (
                <div
                  key={type}
                  className="flex min-h-20 items-center gap-4 rounded-2xl border border-white/10 bg-[#111116] p-5"
                >
                  <span className="font-mono text-xs text-[#f06b8b]">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-semibold leading-6 text-white/80">
                    {type}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="How production works"
              title="A Clear Path from Creative Brief to Final Assets."
              description="Keep planning and reviews visible at every stage, with deliverables and timing agreed around your project."
            />
            <ol
              data-reveal-group
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-[#111116] p-6"
                >
                  <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#f06b8b]">
                    {step.number}
                  </span>
                  <div className="my-5 h-px w-full bg-gradient-to-r from-[#d3325c]/60 to-transparent" />
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="production-faq"
          aria-labelledby="production-faq-heading"
          className="border-y border-white/[0.06] bg-[#0b0b10] px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="mx-auto max-w-4xl">
            <div data-reveal className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#f06b8b]">
                Frequently asked questions
              </p>
              <h2
                id="production-faq-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
              >
                Production questions, answered.
              </h2>
            </div>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-base font-medium text-white transition-colors hover:text-[#f06b8b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c] sm:text-lg">
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <p className="pb-5 pr-10 text-sm leading-7 text-white/65 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div
            data-reveal
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#111116] px-6 py-12 sm:px-10 sm:py-16 lg:px-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(211,50,92,0.2),transparent_45%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#f06b8b]">
                  Have a production in mind?
                </p>
                <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                  Let&apos;s make something worth looking at.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/65">
                  Tell us what you are creating, where it will be used, and
                  what you need to capture. We&apos;ll help shape a practical
                  production plan.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
              >
                Start a production brief
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </ServicePageMotion>
  );
}
