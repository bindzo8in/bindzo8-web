import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Crosshair,
  Eye,
  FileCheck2,
  Globe2,
  GraduationCap,
  Handshake,
  HeartPulse,
  House,
  Languages,
  Layers3,
  LineChart,
  MapPin,
  Megaphone,
  MonitorPlay,
  MousePointerClick,
  PackageCheck,
  Plane,
  Play,
  Smartphone,
  Search,
  Volume2,
  Settings2,
  SlidersHorizontal,
  ShieldCheck,
  ShoppingBag,
  Target,
  Tv,
  Users,
  Video,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const campaignServices: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Programmatic display advertising",
    description:
      "Plan display campaigns around eligible inventory, audience context, creative formats, and the role each placement should play.",
    icon: MonitorPlay,
  },
  {
    title: "Online video advertising",
    description:
      "Prepare video campaigns with suitable audiences, placements, creative specifications, and measurement for the campaign brief.",
    icon: Video,
  },
  {
    title: "Audience targeting and segmentation",
    description:
      "Translate your audience strategy into eligible platform segments, contextual signals, and consented first-party data where available.",
    icon: Users,
  },
  {
    title: "Campaign strategy and media planning",
    description:
      "Align campaign structure, markets, inventory, timing, and budget considerations with your business and marketing objectives.",
    icon: Crosshair,
  },
  {
    title: "Remarketing and audience re-engagement",
    description:
      "Assess whether eligible, consented audience lists and campaign settings can support a responsible re-engagement plan.",
    icon: Activity,
  },
  {
    title: "Campaign optimization",
    description:
      "Review available delivery and performance signals, then make agreed adjustments to pacing, audiences, placements, or creative.",
    icon: Settings2,
  },
  {
    title: "Creative and campaign setup",
    description:
      "Organize campaign structure, creative assets, landing pages, tracking requirements, and pre-launch checks.",
    icon: Layers3,
  },
  {
    title: "Reporting and measurement",
    description:
      "Summarize delivery and configured outcomes clearly, noting the attribution, consent, and data limitations that apply.",
    icon: BarChart3,
  },
];

const platformBenefits: { title: string; description: string; icon: LucideIcon }[] =
  [
    {
      title: "Centralized campaign management",
      description:
        "Manage eligible programmatic campaign activity from a central platform workflow.",
      icon: Layers3,
    },
    {
      title: "Audience and contextual options",
      description:
        "Consider available audience and contextual approaches, subject to eligibility and account configuration.",
      icon: Users,
    },
    {
      title: "Display and video workflows",
      description:
        "Plan display and video campaigns where the advertiser, format, and inventory are supported.",
      icon: MonitorPlay,
    },
    {
      title: "Delivery and frequency controls",
      description:
        "Use relevant pacing, frequency, and inventory controls where available for the campaign setup.",
      icon: SlidersHorizontal,
    },
    {
      title: "Campaign reporting",
      description:
        "Review the delivery and performance information made available by the platform and tracking setup.",
      icon: LineChart,
    },
    {
      title: "Broader media coordination",
      description:
        "Coordinate programmatic activity with other marketing channels, creative, and landing-page plans.",
      icon: Workflow,
    },
  ];

const objectives: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Brand awareness",
    description:
      "Prioritize suitable inventory, creative reach, and delivery indicators that support brand visibility.",
    icon: Eye,
  },
  {
    title: "Reach and frequency",
    description:
      "Plan eligible audience coverage and exposure controls, taking account of available inventory and settings.",
    icon: Users,
  },
  {
    title: "Product and service consideration",
    description:
      "Use relevant messaging and creative formats to help audiences learn more about an offer.",
    icon: Search,
  },
  {
    title: "Website traffic",
    description:
      "Align placements and landing pages around visits, then evaluate the configured traffic-quality signals.",
    icon: MousePointerClick,
  },
  {
    title: "Ecommerce promotion",
    description:
      "Plan product-led campaigns with suitable catalogue, creative, and conversion measurement requirements.",
    icon: ShoppingBag,
  },
  {
    title: "Lead generation support",
    description:
      "Coordinate campaign audiences and landing pages with a clear lead journey and eligible conversion events.",
    icon: Target,
  },
];

const processSteps: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Business and campaign discovery",
    description:
      "Clarify the business objective, audience, markets, timeline, existing assets, and account access.",
    icon: Search,
  },
  {
    number: "02",
    title: "Media planning and strategy",
    description:
      "Agree the eligible channels, inventory approach, audience plan, budget assumptions, and measurement needs.",
    icon: Crosshair,
  },
  {
    number: "03",
    title: "Creative preparation and setup",
    description:
      "Check assets, destinations, campaign structure, tracking requirements, and applicable policy considerations.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Launch and quality assurance",
    description:
      "Review settings and eligible creative before launch, then check that the campaign is serving as expected.",
    icon: CheckCircle2,
  },
  {
    number: "05",
    title: "Optimization and reporting",
    description:
      "Review available delivery and measurement signals, make agreed optimizations, and share clear updates.",
    icon: LineChart,
  },
  {
    number: "06",
    title: "Review and next steps",
    description:
      "Discuss what the available data indicates, what remains uncertain, and how to approach the next campaign period.",
    icon: Handshake,
  },
];

const industries: {
  name: string;
  description: string;
  icon: LucideIcon;
  detail: string;
}[] = [
  {
    name: "Ecommerce and retail",
    description:
      "Product discovery, seasonal campaigns, and store visits or sales support.",
    icon: ShoppingBag,
    detail: "PRODUCT & RETAIL",
  },
  {
    name: "Education and EdTech",
    description:
      "Course, programme, and institution campaigns with appropriate audience and policy checks.",
    icon: GraduationCap,
    detail: "LEARNING",
  },
  {
    name: "Real estate",
    description:
      "Local property and project awareness planned around relevant markets and eligible placements.",
    icon: House,
    detail: "PROPERTY",
  },
  {
    name: "Healthcare and wellness",
    description:
      "Campaign planning that respects sensitive-category requirements and applicable advertising policies.",
    icon: HeartPulse,
    detail: "WELLNESS",
  },
  {
    name: "Travel and hospitality",
    description:
      "Destination, property, and seasonal messaging for suitable audience journeys.",
    icon: Plane,
    detail: "TRAVEL",
  },
  {
    name: "B2B and enterprise services",
    description:
      "Business-focused messaging planned around relevant audiences, content, and longer consideration journeys.",
    icon: Building2,
    detail: "BUSINESS",
  },
  {
    name: "Consumer brands and FMCG",
    description:
      "Product and brand campaigns coordinated with market, creative, and distribution context.",
    icon: PackageCheck,
    detail: "CONSUMER",
  },
];

const teamStrengths: { title: string; description: string; icon: LucideIcon }[] =
  [
    {
      title: "Strategy tied to your objective",
      description:
        "Campaign decisions start with what your business needs to learn or achieve.",
      icon: Target,
    },
    {
      title: "Structured setup and checks",
      description:
        "Campaign structure, assets, destinations, and measurement are reviewed before launch.",
      icon: FileCheck2,
    },
    {
      title: "Appropriate audience planning",
      description:
        "Audience and inventory options are considered against eligibility, consent, and brand suitability.",
      icon: ShieldCheck,
    },
    {
      title: "Clear measurement context",
      description:
        "Reporting explains what is configured, what is available, and what the data cannot show.",
      icon: BarChart3,
    },
    {
      title: "Transparent cost discussion",
      description:
        "Media budgets, third-party costs, and management fees are identified in the agreed scope.",
      icon: CircleDollarSign,
    },
    {
      title: "Ongoing review",
      description:
        "Optimization and recommendations are based on the campaign data and access available.",
      icon: Clock3,
    },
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
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d3325c] sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
        {description}
      </p>
    </div>
  );
}

function CampaignDashboard() {
  return (
    <div
      data-hero-visual
      role="img"
      aria-label="Illustrative programmatic campaign dashboard showing planning, supported channels, and measurement setup without campaign results"
      className="relative mx-auto w-full max-w-[620px]"
    >
      <div className="absolute -inset-8 -z-10 rounded-full bg-[#d3325c]/15 blur-3xl sm:-inset-12" />
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101016] p-3 shadow-2xl shadow-black/40 sm:p-5">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d3325c]/15 text-[#f06b8b]">
              <Megaphone aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Campaign workspace
              </p>
              <p className="mt-1 text-xs text-white/45">
                Illustrative planning view
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#f5b546]/25 bg-[#f5b546]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#f5b546]">
            Planning
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs text-white/45">Campaign objective</p>
                <p className="mt-1 text-sm font-semibold">Set to brief</p>
              </div>
              <Crosshair
                aria-hidden="true"
                className="h-5 w-5 text-[#d3325c]"
              />
            </div>
            <div className="mt-5 flex h-24 items-end gap-2 rounded-xl bg-[#08080d] px-3 pb-3 pt-5">
              {[32, 51, 42, 70, 56, 82, 66, 91, 73, 84, 62, 76].map(
                (height, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className="min-w-1 flex-1 rounded-t-sm bg-gradient-to-t from-[#d3325c]/30 to-[#d3325c]"
                    style={{ height: `${height}%` }}
                  />
                ),
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] text-white/40">
              <span>Planning illustration</span>
              <span>No results shown</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            {[
              { label: "Audience plan", value: "Eligibility review", icon: Users },
              { label: "Measurement", value: "Setup to confirm", icon: BarChart3 },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-3 sm:p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-white/45">{label}</p>
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-[#f5b546]"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold text-white/85">
                  {value}
                </p>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full w-2/3 rounded-full bg-[#d3325c]/75" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.025] p-3">
          {["Display", "Video", "Audience", "Measurement"].map((item, index) => (
            <div key={item} className="flex min-w-0 flex-1 items-center gap-2">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  index === 0
                    ? "bg-[#d3325c] text-white"
                    : "bg-white/10 text-white/65"
                }`}
              >
                {index === 0 ? (
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                ) : (
                  <span className="text-[10px] font-semibold">{index + 1}</span>
                )}
              </span>
              <span className="truncate text-[10px] font-medium text-white/65 sm:text-xs">
                {item}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 px-1 text-[10px] leading-5 text-white/40">
          Illustrative interface only. Inventory, controls, and measurement
          depend on campaign and account eligibility.
        </p>
      </div>
      <div className="absolute -bottom-5 -left-2 hidden rounded-2xl border border-white/10 bg-[#111116] p-4 shadow-xl sm:block">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d3325c]/15 text-[#f06b8b]">
            <ShieldCheck aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">Policy-aware setup</p>
            <p className="mt-1 text-[10px] text-white/45">
              Review before activation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="overview"
      className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-36 md:pb-28 xl:min-h-[760px] xl:pt-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_35%,rgba(211,50,92,0.19),transparent_38%),radial-gradient(ellipse_at_8%_85%,rgba(245,181,70,0.07),transparent_28%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 xl:grid-cols-[0.95fr_1.05fr] xl:gap-10">
        <div className="max-w-2xl">
          <p
            data-hero-item
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d3325c]/25 bg-[#d3325c]/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f06b8b] sm:text-xs"
          >
            <Megaphone aria-hidden="true" className="h-4 w-4" />
            Programmatic advertising services
          </p>
          <h1
            data-hero-item
            className="text-balance text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl"
          >
            DV360 Advertising Services for{" "}
            <span className="text-white/50">Smarter Digital Campaigns</span>
          </h1>
          <p
            data-hero-item
            className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
          >
            Reach relevant audiences across supported digital advertising
            inventory with data-driven media planning, audience targeting, and
            campaign optimization. We help Indian businesses plan, manage, and
            measure programmatic advertising campaigns using Display &amp;
            Video 360, aligned with their marketing objectives.
          </p>
          <div
            data-hero-item
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] hover:shadow-[#d3325c]/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
            >
              Discuss Your Campaign
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c]/70 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
            >
              Explore Our DV360 Services
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ul
            data-hero-item
            className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/65"
          >
            {[
              "Campaign planning",
              "Audience strategy",
              "Measurement setup",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#f5b546]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <CampaignDashboard />
      </div>
    </section>
  );
}

function IntroductionSection() {
  const workflow = [
    { label: "Plan", icon: Crosshair },
    { label: "Audience", icon: Users },
    { label: "Media", icon: Globe2 },
    { label: "Measure", icon: BarChart3 },
  ];

  return (
    <section className="border-y border-white/[0.06] bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Display & Video 360"
            title="Reach the Right Audience with Programmatic Advertising"
            description="Google Display & Video 360 is a programmatic media-buying and campaign-management platform. It brings campaign planning, eligible inventory, creative workflows, and measurement tools into a connected workspace."
          />
          <p
            data-reveal
            className="max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8"
          >
            We help translate your business brief into a practical plan:
            audience and location considerations, available inventory, display
            or video creative, frequency and delivery settings where supported,
            and the reporting needed to review progress. The platform options
            available to each campaign depend on advertiser access, account
            configuration, inventory, consent, and policy eligibility.
          </p>
        </div>

        <div
          data-reveal
          className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 sm:p-7"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d3325c]">
                Campaign workflow
              </p>
              <h3 className="mt-2 text-lg font-bold sm:text-xl">
                From brief to measurement
              </h3>
            </div>
            <Workflow
              aria-hidden="true"
              className="h-6 w-6 shrink-0 text-[#f5b546]"
            />
          </div>
          <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {workflow.map(({ label, icon: Icon }, index) => (
              <li
                key={label}
                className="relative rounded-2xl border border-white/10 bg-[#05050a]/70 p-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="mt-4 block text-sm font-semibold">{label}</span>
                <span className="mt-1 block text-[10px] text-white/40">
                  Stage {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs leading-6 text-white/45">
            A planning illustration—not a representation of live platform
            access or campaign results.
          </p>
        </div>
      </div>
    </section>
  );
}

function VideoAdvertisingSection() {
  const placements: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[] = [
    {
      title: "YouTube video ads",
      description:
        "Plan in-stream and other eligible YouTube video placements around your audience, creative, and campaign objective.",
      icon: Play,
    },
    {
      title: "Connected TV",
      description:
        "Explore supported streaming and television inventory when it is available for your campaign and account.",
      icon: Tv,
    },
    {
      title: "Mobile video",
      description:
        "Prepare video creative and landing journeys for relevant mobile viewing environments and screen sizes.",
      icon: Smartphone,
    },
  ];

  const supportedChannels: {
    label: string;
    icon: LucideIcon;
    active?: boolean;
  }[] = [
    { label: "Display", icon: MonitorPlay, active: true },
    { label: "Video", icon: Video },
    { label: "YouTube", icon: Play },
    { label: "Audio", icon: Volume2 },
    { label: "Native", icon: Smartphone },
    { label: "CTV", icon: Tv },
  ];

  return (
    <section className="overflow-hidden border-b border-white/[0.06] bg-[#05050a] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal>
          <SectionHeading
            eyebrow="DV360 video advertising"
            title="Put Your Video Ads Where People Watch"
            description="Bring your brand story to video environments with campaign planning that connects the creative, audience, placement, and measurement."
          />
          <p className="max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
            From YouTube video campaigns to supported connected-TV inventory,
            we help prepare the campaign details and creative requirements for
            the placements that fit your brief. Available formats and inventory
            depend on account access, campaign settings, region, and platform
            eligibility.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
              Channels supported
            </p>
            <div className="flex flex-wrap gap-3">
              {supportedChannels.map(({ label, icon: Icon, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 rounded-2xl border px-3 py-2 shadow-sm ${
                    active
                      ? "border-[#5be3be]/60 bg-[#0d2d2d] shadow-[#5be3be]/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      active
                        ? "bg-[#5be3be] text-[#02251d]"
                        : "bg-white/[0.06] text-white/80"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-white/85">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Audience and placement planning",
              "Video creative readiness checks",
              "Campaign setup and quality review",
              "Delivery and measurement reporting",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/75">
                <Check
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-[#f5b546]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-full bg-[#d3325c]/15 blur-3xl"
          />
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101016] p-4 shadow-2xl shadow-black/40 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3325c]/15 text-[#f06b8b]">
                  <Video aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Video campaign</p>
                  <p className="mt-1 text-xs text-white/45">Placement preview</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                Illustration
              </span>
            </div>

            <div className="relative mt-5 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(211,50,92,0.35),transparent_55%),linear-gradient(135deg,#27212b,#101016_70%)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(130deg,transparent_20%,rgba(255,255,255,0.06)_50%,transparent_72%)]"
              />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                Video creative
              </span>
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white shadow-lg backdrop-blur-sm">
                <Play aria-hidden="true" className="ml-1 h-7 w-7 fill-current" />
              </span>
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3">
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                  <span className="block h-full w-1/3 rounded-full bg-[#d3325c]" />
                </span>
                <span className="text-[10px] font-medium text-white/60">Preview</span>
              </div>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {placements.map(({ title, description, icon: Icon }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 text-[#f06b8b]"
                  />
                  <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    {description}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[10px] leading-5 text-white/40">
              Illustrative preview only. No video is playing and no campaign results are shown.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our DV360 services"
          title="Complete DV360 Campaign Management Solutions"
          description="Get support across the campaign lifecycle, from first media plan through setup, delivery reviews, and reporting."
          centered
        />
        <div
          data-reveal-group
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {campaignServices.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group min-h-64 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-[#d3325c]/50 hover:bg-white/[0.06] sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d3325c]/25 bg-[#d3325c]/10 text-[#f06b8b] transition-colors group-hover:bg-[#d3325c] group-hover:text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f06b8b]"
                />
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/60">
                {description}
              </p>
            </article>
          ))}
        </div>
        <div data-reveal className="mt-9 text-center">
          <Link
            href="/contact"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
          >
            Explore Your Campaign Options
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyDV360Section() {
  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="A connected media workflow"
            title="Plan and Manage Programmatic Media with Greater Control"
            description="DV360 can bring eligible programmatic buying activity and campaign management into one platform workflow, with controls that vary by inventory, account, and campaign configuration."
          />
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {platformBenefits.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                data-reveal
                className="flex gap-3 border-b border-white/10 py-5"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          role="img"
          aria-label="Illustrative campaign controls for channel, audience, frequency, and reporting; availability varies by account and inventory"
          className="rounded-3xl border border-white/10 bg-[#101016] p-5 shadow-2xl sm:p-7"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs text-white/45">Planning workspace</p>
              <h3 className="mt-1 text-lg font-bold">Campaign controls</h3>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3325c]/15 text-[#f06b8b]">
              <Settings2 aria-hidden="true" className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {[
              { name: "Channel and inventory", icon: Globe2 },
              { name: "Audience and context", icon: Users },
              { name: "Delivery and frequency", icon: Activity },
              { name: "Measurement and reporting", icon: BarChart3 },
            ].map(({ name, icon: Icon }, index) => (
              <div
                key={name}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-[#f5b546]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium text-white/80">
                  {name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white/35">
                  {index < 2 ? "Plan" : "Review"}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-xl border border-[#f5b546]/15 bg-[#f5b546]/[0.04] p-3 text-xs leading-5 text-white/55">
            Specific formats, targeting, frequency controls, and reporting
            depend on advertiser eligibility, platform configuration, and
            available inventory.
          </p>
        </div>
      </div>
    </section>
  );
}

function ObjectivesSection() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Campaign objectives"
          title="DV360 Campaigns Aligned with Your Business Goals"
          description="Your objective informs the audience, creative, landing-page, and measurement plan. Campaign delivery and outcomes depend on the final setup and available data."
        />
        <div
          data-reveal-group
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {objectives.map(({ title, description, icon: Icon }, index) => (
            <article
              key={title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#d3325c]/40 hover:bg-white/[0.055] sm:p-7"
            >
              <span className="absolute right-5 top-4 font-kumbh text-5xl font-black tracking-tight text-white/[0.035]">
                0{index + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-6 text-lg font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">
                {description}
              </p>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-6 text-xs leading-6 text-white/45">
          Campaign objectives guide planning; they do not guarantee reach,
          traffic, leads, sales, or return on investment.
        </p>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Campaign process"
          title="A Structured Approach to DV360 Campaign Management"
          description="A clear sequence helps teams agree on responsibilities, decisions, and checks before the campaign goes live."
          centered
        />
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map(({ number, title, description, icon: Icon }) => (
            <li
              key={number}
              data-reveal
              className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="font-kumbh text-sm font-bold tracking-[0.16em] text-[#f5b546]">
                  {number}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/60">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function IndiaPlanningVisual() {
  return (
    <div
      role="img"
      aria-label="Illustrative India campaign-planning graphic showing regional planning labels, language, mobile journey, and consent review; no live targeting or audience data"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101016] p-5 sm:p-7"
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f06b8b]">
              India campaign planning
            </p>
            <p className="mt-1 text-[11px] text-white/45">
              Illustrative planning lens
            </p>
          </div>
          <MapPin aria-hidden="true" className="h-5 w-5 text-[#f5b546]" />
        </div>
        <div className="mt-6 grid items-center gap-5 sm:grid-cols-[0.85fr_1.15fr]">
          <div className="relative mx-auto flex aspect-square w-full max-w-[220px] items-center justify-center">
            <div className="absolute inset-4 rounded-full border border-dashed border-[#d3325c]/30" />
            <div className="absolute inset-10 rounded-full border border-white/10" />
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="relative h-[78%] w-[78%]"
              fill="none"
            >
              <path
                d="M87 12 104 19 111 31 126 37 132 50 148 59 143 72 157 82 150 97 138 105 144 120 133 132 128 148 116 160 109 178 96 171 91 155 80 146 75 131 62 121 59 105 48 95 53 79 65 68 66 53 77 43 80 28Z"
                fill="rgba(211,50,92,0.16)"
                stroke="rgba(240,107,139,0.82)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M71 76 115 97 93 140M111 45 99 90 136 109"
                stroke="rgba(245,181,70,0.55)"
                strokeDasharray="3 5"
                strokeWidth="1.5"
              />
              {[
                [71, 76],
                [115, 97],
                [93, 140],
                [111, 45],
                [136, 109],
              ].map(([cx, cy]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="4"
                  fill="#f5b546"
                  stroke="#101016"
                  strokeWidth="2"
                />
              ))}
            </svg>
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#08080d] px-3 py-1 text-[10px] font-semibold tracking-wider text-white/70">
              INDIA
            </span>
          </div>

          <ul className="space-y-3">
            {[
              { label: "Regional markets", icon: MapPin },
              { label: "Language-appropriate creative", icon: Languages },
              { label: "Mobile-first journey", icon: Smartphone },
              { label: "Consent and eligibility review", icon: ShieldCheck },
            ].map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3"
              >
                <Icon
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#f06b8b]"
                />
                <span className="text-xs font-medium text-white/75 sm:text-sm">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative mt-5 rounded-xl border border-white/10 bg-[#08080d]/80 p-3 text-[10px] leading-5 text-white/45">
          The graphic is illustrative only; it does not show live audience
          sizes, active targeting, or state-level availability.
        </p>
      </div>
    </div>
  );
}

function AudiencePlanningSection() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Audience and location planning"
            title="Campaign Planning Built Around Your Target Market"
            description="Indian campaigns can involve distinct regional markets, languages, devices, and customer journeys. We consider these factors in the media plan, then confirm which targeting options are eligible for the campaign."
          />
          <ul className="space-y-3">
            {[
              "Relevant states, cities, and regional markets",
              "Language-appropriate creative and landing pages",
              "Mobile-first browsing and conversion journeys",
              "Audience eligibility and contextual relevance",
              "Brand suitability and applicable policy restrictions",
            ].map((item) => (
              <li
                key={item}
                data-reveal
                className="flex items-start gap-3 text-sm leading-6 text-white/70"
              >
                <Check
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-[#f5b546]"
                />
                {item}
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-6 text-xs leading-6 text-white/45">
            Audience selection must follow applicable privacy requirements,
            consent conditions, data eligibility rules, and Google advertising
            policies. We only describe or use options supported by the actual
            account and campaign setup.
          </p>
        </div>
        <div data-reveal>
          <IndiaPlanningVisual />
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Industry solutions"
          title="Programmatic Advertising for Different Business Needs"
          description="Campaign strategy and creative should reflect the audience, buying journey, and applicable requirements for each industry."
          centered
        />
        <div
          data-reveal-group
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {industries.map(
            ({ name, description, icon: Icon, detail }, index) => (
              <article
                key={name}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[#d3325c]/45"
              >
                <div
                  role="img"
                  aria-label={`${name} advertising planning illustration`}
                  className="relative flex aspect-[1.55] items-center justify-center overflow-hidden bg-gradient-to-br from-[#d3325c]/[0.12] via-white/[0.035] to-[#f5b546]/[0.06]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute h-28 w-28 rounded-full border border-white/10 transition-transform duration-500 group-hover:scale-125"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute h-20 w-20 rounded-full border border-[#d3325c]/25"
                  />
                  <Icon
                    aria-hidden="true"
                    className="relative h-10 w-10 text-[#f06b8b] transition-transform duration-300 group-hover:-translate-y-1 sm:h-12 sm:w-12"
                    strokeWidth={1.5}
                  />
                  <span className="absolute bottom-3 left-4 text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                    {detail}
                  </span>
                  <span className="absolute right-4 top-3 text-[10px] font-semibold text-white/30">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base font-bold leading-snug text-white">
                    {name}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-white/55">
                    {description}
                  </p>
                </div>
              </article>
            ),
          )}
        </div>
        <p data-reveal className="mt-6 text-center text-xs leading-6 text-white/45">
          Some regulated, sensitive, or restricted categories may have
          additional platform and legal requirements.
        </p>
      </div>
    </section>
  );
}

function ReportingSection() {
  const metrics = [
    "Impressions",
    "Reach and frequency",
    "Clicks and media cost",
    "Video engagement",
    "Configured conversion events",
    "Campaign delivery and pacing",
  ];

  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Reporting and measurement"
            title="Understand Your Campaign Performance"
            description="Useful reporting connects delivery to the campaign objective and explains the context behind each metric."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {metrics.map((metric) => (
              <li
                key={metric}
                data-reveal
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs font-medium text-white/75 sm:text-sm"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#f06b8b]"
                />
                {metric}
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-6 text-xs leading-6 text-white/45">
            Reporting depends on the measurement setup, attribution settings,
            consent, account configuration, and data available. A metric may
            not be available or comparable in every campaign.
          </p>
        </div>

        <div
          data-reveal
          role="img"
          aria-label="Illustrative reporting dashboard with metric categories and no campaign results"
          className="rounded-3xl border border-white/10 bg-[#101016] p-5 sm:p-7"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs text-white/45">Reporting workspace</p>
              <h3 className="mt-1 text-lg font-bold">Campaign review</h3>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3325c]/15 text-[#f06b8b]">
              <LineChart aria-hidden="true" className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              ["Delivery", "Impressions · pacing"],
              ["Audience", "Reach · frequency"],
              ["Engagement", "Clicks · video"],
              ["Outcomes", "Configured events"],
            ].map(([title, detail]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/[0.035] p-3"
              >
                <p className="text-xs font-semibold text-white">{title}</p>
                <p className="mt-2 text-[10px] leading-5 text-white/45">
                  {detail}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-3 flex h-7 items-end gap-1"
                >
                  {[35, 56, 42, 70, 49, 78, 60].map((height, index) => (
                    <span
                      key={index}
                      className="flex-1 rounded-t-sm bg-[#d3325c]/60"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-white/10 bg-[#08080d] p-3 text-[10px] leading-5 text-white/40">
            Illustrative categories only—no real or forecast performance data
            is represented.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why choose our team"
          title="A Campaign Partner Focused on Your Business Goals"
          description="Our role is to keep planning, setup, media decisions, and reporting connected to the brief and clearly scoped."
        />
        <div
          data-reveal-group
          className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {teamStrengths.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="flex gap-4 border-t border-white/10 py-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d3325c]/20 bg-[#d3325c]/10 text-[#f06b8b]">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-3 max-w-3xl text-xs leading-6 text-white/45">
          Platform access, inventory, features, and third-party services are
          subject to availability and eligibility. Any access, fee, and media
          spend arrangements are confirmed in the project scope.
        </p>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-20 sm:px-8 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_75%,rgba(211,50,92,0.2),transparent_42%),radial-gradient(ellipse_at_90%_20%,rgba(245,181,70,0.08),transparent_32%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-10 md:grid-cols-[1fr_auto] md:p-14">
        <div data-reveal className="max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#f06b8b] sm:text-sm">
            Start with a conversation
          </p>
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to Explore Programmatic Advertising for Your Business?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            Tell us about your audience, marketing objectives, and campaign
            requirements. Our team can discuss a suitable programmatic media
            strategy for your business in India.
          </p>
        </div>
        <div
          data-reveal
          className="flex flex-col gap-3 sm:flex-row md:flex-col"
        >
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
          >
            Discuss Your Campaign
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c]/60 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
          >
            Contact Our Team
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DV360FinalCTASection() {
  return <FinalCTASection />;
}

export default function DV360PageSections() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <VideoAdvertisingSection />
      <ServicesSection />
      <WhyDV360Section />
      <ObjectivesSection />
      <ProcessSection />
      <AudiencePlanningSection />
      <IndustriesSection />
      <ReportingSection />
      <WhyChooseUsSection />
    </>
  );
}
