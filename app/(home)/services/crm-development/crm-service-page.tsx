"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleDollarSign,
  Code2,
  Contact,
  CreditCard,
  Database,
  FileText,
  Globe2,
  Headphones,
  KeyRound,
  Layers3,
  Mail,
  MessageSquareText,
  Monitor,
  Plug,
  Search,
  ShieldCheck,
  ShoppingBag,
  Target,
  TrendingUp,
  UserRoundCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import ServicePageMotion from "../components/service-page-motion";
import { crmFaqs } from "./faq-content";

const screenshots = {
  dashboard: "/images/crm/crm-dashboard.webp",
  invoice: "/images/crm/crm-invoice-create.png",
  attendance: "/images/crm/crm-attendance.png",
};

const capabilityItems: { label: string; icon: LucideIcon }[] = [
  { label: "Lead management", icon: Target },
  { label: "Sales pipeline", icon: Workflow },
  { label: "Contact management", icon: Contact },
  { label: "Invoicing", icon: FileText },
  { label: "Team attendance", icon: CalendarCheck },
  { label: "Reports & analytics", icon: BarChart3 },
];

const painPoints: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Scattered customer information",
    description:
      "Bring customer records, conversations, history, and business details into one organized workspace.",
    icon: Contact,
  },
  {
    title: "Missed follow-ups",
    description:
      "Organize reminders, tasks, lead ownership, and next steps so opportunities are easier to manage.",
    icon: CalendarCheck,
  },
  {
    title: "Disconnected sales workflows",
    description:
      "Connect lead qualification, deal progression, quotations, invoices, and customer handovers.",
    icon: Workflow,
  },
  {
    title: "Limited business visibility",
    description:
      "Give managers a clearer view of pipeline activity, team performance, and business reports.",
    icon: BarChart3,
  },
];

const modules: {
  title: string;
  summary: string;
  icon: LucideIcon;
  features: string[];
  image?: string;
  imageAlt?: string;
  previewLabel: string;
}[] = [
  {
    title: "Lead management",
    summary:
      "Structure lead capture, qualification, assignment, and follow-up around your sales process.",
    icon: Target,
    features: [
      "Lead capture and assignment",
      "Lead status and source tracking",
      "Follow-up reminders",
      "Qualification workflows",
    ],
    previewLabel: "Capture · qualify · follow up",
  },
  {
    title: "Contact & customer management",
    summary:
      "Keep useful customer and company context together with a clear record of ongoing relationships.",
    icon: Contact,
    features: [
      "Centralized contact profiles",
      "Customer interaction history",
      "Company and account records",
      "Notes, activity timelines, and custom fields",
    ],
    previewLabel: "People · accounts · history",
  },
  {
    title: "Sales pipeline management",
    summary:
      "Track deals through your own stages and give teams a shared view of opportunities and next steps.",
    icon: Workflow,
    features: [
      "Customizable sales stages",
      "Deal and opportunity tracking",
      "Task and activity management",
      "Pipeline reporting and team visibility",
    ],
    previewLabel: "Qualify → progress → close",
  },
  {
    title: "Invoice & payment workflows",
    summary:
      "Connect customer records to billing tasks and payment status in a workflow scoped to your operations.",
    icon: FileText,
    features: [
      "Invoice creation workflows",
      "Customer billing records",
      "Payment status tracking",
      "Quotations and scoped accounting integrations",
    ],
    image: screenshots.invoice,
    imageAlt: "Screenshot of the CRM invoice creation workflow",
    previewLabel: "Invoice workflow",
  },
  {
    title: "Team attendance & activity",
    summary:
      "Make attendance and employee activity information easier to access within your business workflow.",
    icon: UserRoundCheck,
    features: [
      "Attendance management",
      "Role-based employee views",
      "Team activity records",
      "Reporting, approvals, and scoped integrations",
    ],
    image: screenshots.attendance,
    imageAlt: "Screenshot of the CRM attendance management screen",
    previewLabel: "Team operations",
  },
  {
    title: "Analytics & business reports",
    summary:
      "Bring activity and customer data into useful reports that support day-to-day business decisions.",
    icon: TrendingUp,
    features: [
      "Lead conversion reports",
      "Sales pipeline summaries",
      "Activity reporting",
      "Customer trends and custom dashboards",
    ],
    previewLabel: "Activity · pipeline · insight",
  },
];

const showcases = [
  {
    eyebrow: "CRM dashboard",
    title: "Your business at a glance",
    description:
      "View customer activity, operational information, and key business metrics from a centralized CRM dashboard.",
    image: screenshots.dashboard,
    alt: "Actual CRM dashboard showing business and customer information",
  },
  {
    eyebrow: "Invoice creation",
    title: "Simplified invoice workflows",
    description:
      "Bring customer information and invoice creation into a connected workflow that supports your billing operations.",
    image: screenshots.invoice,
    alt: "Actual CRM invoice creation screen",
  },
  {
    eyebrow: "Attendance management",
    title: "Connected team operations",
    description:
      "Keep attendance and employee activity information accessible within your business management workflow.",
    image: screenshots.attendance,
    alt: "Actual CRM attendance management screen",
  },
];

const offTheShelfPoints = [
  "Standardized workflow options",
  "Features determined by the vendor",
  "Potential per-user subscription costs",
  "Integrations depend on platform capability",
  "Customization varies by product and plan",
];

const customPoints = [
  "Workflows designed around requirements",
  "Custom fields and role-specific interfaces",
  "Integrations scoped to selected systems",
  "Control over feature priorities",
  "Hosting and data architecture choices shaped by project needs",
];

const integrations: {
  label: string;
  icon: LucideIcon;
  x: number;
  y: number;
}[] = [
  { label: "ERP systems", icon: Building2, x: 43, y: 10 },
  { label: "Accounting", icon: CircleDollarSign, x: 78, y: 18 },
  { label: "Email", icon: Mail, x: 90, y: 50 },
  { label: "Marketing", icon: MessageSquareText, x: 78, y: 82 },
  { label: "E-commerce", icon: ShoppingBag, x: 50, y: 92 },
  { label: "Payments", icon: CreditCard, x: 22, y: 82 },
  { label: "Support tools", icon: Headphones, x: 10, y: 50 },
  { label: "Business APIs", icon: Globe2, x: 22, y: 18 },
];

const processSteps: {
  title: string;
  description: string;
  deliverable: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Business discovery",
    description:
      "Align on users, outcomes, current tools, constraints, and the first useful release.",
    deliverable: "Project brief",
    icon: Search,
  },
  {
    title: "Workflow mapping",
    description:
      "Map lead, customer, sales, billing, and team workflows with the people who use them.",
    deliverable: "Workflow map",
    icon: Workflow,
  },
  {
    title: "UI/UX design & prototype",
    description:
      "Shape the information architecture and test key journeys before implementation.",
    deliverable: "CRM prototype",
    icon: Layers3,
  },
  {
    title: "CRM development",
    description:
      "Build prioritized modules and business logic in agreed, reviewable increments.",
    deliverable: "Working modules",
    icon: Code2,
  },
  {
    title: "Integration & data migration",
    description:
      "Plan and validate the integrations and data transfer included in the project scope.",
    deliverable: "Connected data",
    icon: Database,
  },
  {
    title: "Testing & deployment",
    description:
      "Validate agreed workflows, resolve issues, and prepare teams for a considered launch.",
    deliverable: "Release plan",
    icon: Check,
  },
  {
    title: "Maintenance & enhancement",
    description:
      "Review feedback and plan support or future improvements based on your team's needs.",
    deliverable: "Improvement roadmap",
    icon: Activity,
  },
];

const architectureLayers = [
  {
    label: "Frontend",
    detail: "Web dashboard and responsive interfaces",
    icon: Monitor,
  },
  {
    label: "Application",
    detail: "CRM modules, permissions, and workflow logic",
    icon: Workflow,
  },
  {
    label: "Integration",
    detail: "APIs, webhooks, and scoped external systems",
    icon: Plug,
  },
  {
    label: "Data",
    detail: "Customer records, activity history, and reporting",
    icon: Database,
  },
  {
    label: "Infrastructure",
    detail: "Hosting, monitoring, security, and deployment",
    icon: Globe2,
  },
];

const securityCapabilities = [
  "Role-based permissions",
  "Controlled customer-record access",
  "Secure authentication",
  "Backup and recovery planning",
  "Audit trails where required",
  "Secure API integrations",
  "Hosting and data-retention options",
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

function ScreenshotFrame({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 92vw, 720px",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`relative aspect-[128/63] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0e] shadow-2xl shadow-black/40 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 flex h-9 items-center gap-1.5 border-b border-white/10 bg-[#15151b]/95 px-4"
      >
        <span className="h-2 w-2 rounded-full bg-[#d3325c]/80" />
        <span className="h-2 w-2 rounded-full bg-[#f5b546]/80" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="ml-3 h-4 w-2/5 rounded-full bg-white/[0.06]" />
      </div>
    </div>
  );
}

function ModuleVisual({
  module,
}: {
  module: (typeof modules)[number];
}) {
  if (module.image && module.imageAlt) {
    return (
      <div className="relative mt-5 aspect-[128/63] overflow-hidden rounded-xl border border-white/10 bg-[#09090c]">
        <Image
          src={module.image}
          alt={module.imageAlt}
          fill
          sizes="(max-width: 1024px) 90vw, 360px"
          className="object-cover"
        />
      </div>
    );
  }

  const Icon = module.icon;

  return (
    <div
      aria-hidden="true"
      className="mt-5 flex min-h-24 items-center justify-between rounded-xl border border-white/[0.07] bg-[#0c0c11] px-4"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d3325c]/20 bg-[#d3325c]/10 text-[#f06b8b]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-xs font-medium text-white/60">
          {module.previewLabel}
        </span>
      </div>
      <ArrowDownRight className="h-4 w-4 text-[#f5b546]/70" />
    </div>
  );
}

function CRMHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-full bg-[#d3325c]/15 blur-3xl"
      />
      <div className="relative rounded-[2rem] border border-white/10 bg-[#111116] p-3 shadow-2xl shadow-black/40 sm:p-5">
        <div className="relative w-full">
          <ScreenshotFrame
            src={screenshots.dashboard}
            alt="Actual CRM dashboard showing business and customer information"
            className="rounded-2xl"
            sizes="(max-width: 768px) 90vw, 610px"
          />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-1">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f06b8b]">
            Bindzo 8 CRM
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            A workspace shaped around your business
          </p>
        </div>
        <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:inline-flex">
          Product interface
        </span>
      </div>
    </div>
  );
}

export default function CRMServicePage() {
  const [activeModule, setActiveModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <ServicePageMotion>
      <main className="overflow-hidden bg-[#08080c] font-kumbh text-white selection:bg-[#d3325c] selection:text-white">
        <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-36 md:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_35%,rgba(211,50,92,0.18),transparent_38%),radial-gradient(ellipse_at_8%_85%,rgba(245,181,70,0.06),transparent_28%)]"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-12 xl:grid-cols-[0.9fr_1.1fr] xl:gap-10">
            <div className="max-w-2xl">
              <p
                data-hero-item
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d3325c]/25 bg-[#d3325c]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#f06b8b]"
              >
                Custom CRM development
              </p>
              <h1
                data-hero-item
                className="text-balance text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                A CRM Built Around Your Customers.{" "}
                <span className="text-[#f06b8b]">Designed Around Your Business.</span>
              </h1>
              <p
                data-hero-item
                className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
              >
                Build a custom CRM platform that connects leads, sales
                pipelines, customer relationships, invoices, team activities,
                and business reporting in one connected workspace.
              </p>
              <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
                >
                  Discuss Your CRM Project
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="#crm-capabilities"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c]/70 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
                >
                  Explore CRM Capabilities
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
              <ul
                data-hero-item
                className="mt-8 grid gap-3 text-xs text-white/65 sm:grid-cols-3"
              >
                {[
                  "Tailored business workflows",
                  "Connected business systems",
                  "Scalable CRM architecture",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#f5b546]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div data-hero-visual>
              <CRMHeroVisual />
            </div>
          </div>
        </section>

        <section
          id="crm-capabilities"
          aria-label="CRM capabilities"
          className="border-y border-white/[0.06] bg-[#0c0c10] px-5 py-5 sm:px-8"
        >
          <div className="mx-auto max-w-7xl overflow-x-auto">
            <ul className="flex min-w-max items-center justify-start gap-3 pb-1 md:min-w-0 md:justify-between">
              {capabilityItems.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 text-sm font-medium text-white/75 md:border-0 md:bg-transparent md:px-2"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#f06b8b]" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="The challenge"
              title="Your Customer Data Deserves More Than Disconnected Tools."
              description="When customer records, sales activities, follow-ups, invoices, and team operations live in separate systems, opportunities are missed and reporting becomes harder. A custom CRM brings these workflows together around the way your business actually operates."
            />
            <div
              data-reveal-group
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              {painPoints.map(({ title, description, icon: Icon }, index) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-white/10 bg-[#111116] p-6 transition-colors duration-300 hover:border-[#d3325c]/45 hover:bg-[#15151b]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d3325c]/20 bg-[#d3325c]/10 text-[#f06b8b]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-white/30">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0b0b10] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Connected CRM modules"
              title="Every Customer Interaction. One Connected CRM."
              description="Explore the CRM modules we can customize to support your business processes. Select a module to see example capabilities and the related product preview."
              centered
            />
            <div
              data-reveal-group
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
              {modules.map((module, index) => {
                const Icon = module.icon;
                const expanded = activeModule === index;
                const detailsId = `crm-module-details-${index}`;

                return (
                  <article
                    key={module.title}
                    className={`rounded-2xl border bg-[#111116] p-5 transition-all duration-300 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none sm:p-6 ${
                      expanded
                        ? "border-[#d3325c]/50"
                        : "border-white/10 hover:border-[#d3325c]/35"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={detailsId}
                      onClick={() =>
                        setActiveModule(expanded ? null : index)
                      }
                      className="group flex min-h-16 w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
                    >
                      <span className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-lg font-bold text-white">
                            {module.title}
                          </span>
                          <span className="mt-2 block text-sm leading-6 text-white/60">
                            {module.summary}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`mt-1 h-4 w-4 shrink-0 text-white/45 transition-transform duration-200 motion-reduce:transition-none ${
                          expanded ? "rotate-180 text-[#f06b8b]" : ""
                        }`}
                      />
                    </button>
                    <ModuleVisual module={module} />
                    <div
                      id={detailsId}
                      aria-hidden={!expanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${
                        expanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <ul className="space-y-2 border-t border-white/10 pt-4 mt-4">
                          {module.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-sm leading-6 text-white/70"
                            >
                              <Check
                                aria-hidden="true"
                                className="mt-1 h-4 w-4 shrink-0 text-[#f5b546]"
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Product preview"
              title="A Closer Look at Your CRM Workspace"
              description="These real CRM screens show how customer, billing, and team workflows can come together. The final experience can be scoped to your team's needs."
            />
            <div className="space-y-8 md:space-y-12">
              {showcases.map((item, index) => (
                <article
                  key={item.eyebrow}
                  data-reveal
                  className={`grid items-center gap-8 rounded-[2rem] border border-white/10 bg-[#111116] p-4 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <ScreenshotFrame
                    src={item.image}
                    alt={item.alt}
                    className="w-full"
                    sizes="(max-width: 1024px) 90vw, 600px"
                  />
                  <div className="px-2 pb-3 lg:px-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f06b8b]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-7 text-white/65">
                      {item.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/70">
                      <Check
                        aria-hidden="true"
                        className="h-4 w-4 text-[#f5b546]"
                      />
                      Actual CRM product screenshot
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0b0b10] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Choosing the right approach"
              title="Why Build a Custom CRM for Your Business?"
              description="Custom development is not the right answer for every team. Compare workflow fit, ownership, budget, maintenance, integrations, and scale before choosing an approach."
              centered
            />
            <div className="grid gap-5 lg:grid-cols-2">
              {[
                {
                  title: "Off-the-shelf CRM",
                  icon: Building2,
                  points: offTheShelfPoints,
                  accent: false,
                },
                {
                  title: "Custom CRM",
                  icon: Workflow,
                  points: customPoints,
                  accent: true,
                },
              ].map(({ title, icon: Icon, points, accent }) => (
                <article
                  key={title}
                  data-reveal
                  className={`rounded-[2rem] border p-6 sm:p-8 ${
                    accent
                      ? "border-[#d3325c]/30 bg-[#111116]"
                      : "border-white/10 bg-[#111116]"
                  }`}
                >
                  <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        accent
                          ? "bg-[#d3325c]/10 text-[#f06b8b]"
                          : "bg-white/[0.05] text-white/75"
                      }`}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                  </div>
                  <ul className="mt-5 space-y-4">
                    {points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-6 text-white/70"
                      >
                        <Check
                          aria-hidden="true"
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            accent ? "text-[#f5b546]" : "text-white/45"
                          }`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Integrations ecosystem"
              title="Connect Your CRM to the Tools You Already Use."
              description="Plan a connected workspace with the systems relevant to your business. Integration feasibility and scope depend on available access, APIs, and data requirements."
              centered
            />
            <div
              data-reveal
              className="relative mx-auto hidden aspect-[1.8/1] max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#111116] md:block"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M50 50 L43 10 M50 50 L78 18 M50 50 L90 50 M50 50 L78 82 M50 50 L50 92 M50 50 L22 82 M50 50 L10 50 M50 50 L22 18"
                  fill="none"
                  stroke="rgba(211,50,92,0.32)"
                  strokeDasharray="2 1.5"
                  strokeWidth="0.35"
                />
                <g className="motion-reduce:hidden">
                  <circle r="0.8" fill="#f5b546">
                    <animateMotion
                      dur="5s"
                      repeatCount="indefinite"
                      path="M50 50 L43 10"
                    />
                  </circle>
                  <circle r="0.8" fill="#f5b546">
                    <animateMotion
                      dur="6s"
                      repeatCount="indefinite"
                      path="M50 50 L90 50"
                    />
                  </circle>
                  <circle r="0.8" fill="#f5b546">
                    <animateMotion
                      dur="5.5s"
                      repeatCount="indefinite"
                      path="M50 50 L22 82"
                    />
                  </circle>
                </g>
              </svg>
              <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#d3325c]/40 bg-[#17131a] text-center shadow-[0_0_50px_rgba(211,50,92,0.2)]">
                <Workflow
                  aria-hidden="true"
                  className="h-6 w-6 text-[#f06b8b]"
                />
                <span className="mt-2 text-xs font-bold text-white">
                  CRM core
                </span>
              </div>
              {integrations.map(({ label, icon: Icon, x, y }) => (
                <div
                  key={label}
                  className="absolute z-10 flex min-h-12 -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-[#15151b] px-3 py-2 text-xs font-semibold text-white/80 shadow-lg"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-[#f5b546]"
                  />
                  {label}
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:hidden">
              {integrations.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-[#111116] px-4 text-sm font-medium text-white/75"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-[#f5b546]"
                  />
                  {label}
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-xs leading-6 text-white/45">
              Connectors are assessed and scoped for each project; availability
              depends on the selected platforms and access.
            </p>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0b0b10] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="CRM development process"
              title="From Business Requirements to a CRM Your Team Can Use."
              description="Move through visible stages, review working decisions, and keep the project grounded in agreed business priorities."
            />
            <ol
              data-reveal-group
              className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7"
            >
              {processSteps.map(({ title, description, deliverable, icon: Icon }, index) => (
                <li
                  key={title}
                  className="relative rounded-2xl border border-white/10 bg-[#111116] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d3325c]/25 bg-[#d3325c]/10 text-sm font-bold text-[#f06b8b]">
                      {index + 1}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 text-white/45"
                    />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {description}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f5b546]">
                    Deliverable: {deliverable}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Technology & architecture"
              title="A Scalable Foundation for Your Customer Relationships."
              description="Choose technologies and infrastructure to suit the CRM scope, integration requirements, and your team's operations. These are possible implementation layers, not a claim that every project uses the same stack."
            />
            <div
              data-reveal-group
              className="rounded-[2rem] border border-white/10 bg-[#111116] p-4 sm:p-6"
            >
              {architectureLayers.map(({ label, detail, icon: Icon }, index) => (
                <div
                  key={label}
                  className="relative flex items-center gap-4 border-b border-white/[0.07] py-4 last:border-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="text-sm font-bold text-white">{label}</h3>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/35">
                        Layer 0{index + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-white/55">
                      {detail}
                    </p>
                  </div>
                  {index < architectureLayers.length - 1 && (
                    <ArrowDownRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#f5b546]/65"
                    />
                  )}
                </div>
              ))}
              <div className="mt-5 flex flex-wrap gap-2">
                {["Next.js", "React", "Node.js", "PostgreSQL", "REST APIs"].map(
                  (technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/65"
                    >
                      {technology}
                    </span>
                  ),
                )}
              </div>
              <p className="mt-3 text-xs leading-5 text-white/40">
                Example technologies only; final choices depend on project
                requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0b0b10] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-reveal className="relative">
              <ScreenshotFrame
                src={screenshots.dashboard}
                alt="CRM dashboard preview illustrating role-aware customer data"
                sizes="(max-width: 1024px) 90vw, 560px"
              />
              <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#15151b]/95 px-4 py-3 shadow-xl backdrop-blur sm:right-8">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                  <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold text-white">
                  Access rules designed for your roles
                </span>
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Security & access control"
                title="Your Customer Data. Your Access Rules."
                description="Plan access, data handling, and operational safeguards as part of the CRM architecture. Specific controls depend on your requirements and implementation."
              />
              <ul className="grid gap-3 sm:grid-cols-2">
                {securityCapabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex min-h-12 items-center gap-3 rounded-xl border border-white/10 bg-[#111116] px-4 py-3 text-sm text-white/70"
                  >
                    <KeyRound
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#f5b546]"
                    />
                    {capability}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-6 text-white/45">
                Security controls, hosting, data retention, and audit
                requirements are defined with the project. No certification or
                compliance guarantee is implied.
              </p>
            </div>
          </div>
        </section>

        <section
          id="crm-faq"
          aria-labelledby="crm-faq-heading"
          className="px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="mx-auto max-w-4xl">
            <div data-reveal className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#f06b8b]">
                Frequently asked questions
              </p>
              <h2
                id="crm-faq-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
              >
                Custom CRM Development — Frequently Asked Questions
              </h2>
            </div>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {crmFaqs.map((faq, index) => {
                const expanded = openFaq === index;
                const answerId = `crm-faq-answer-${index}`;
                const questionId = `crm-faq-question-${index}`;

                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        id={questionId}
                        aria-expanded={expanded}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenFaq(expanded ? null : index)
                        }
                        className="flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left text-base font-medium text-white transition-colors hover:text-[#f06b8b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c] sm:text-lg"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!expanded}
                      className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                        expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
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

        <section className="px-5 pb-20 sm:px-8 md:pb-28">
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
                  Let&apos;s build a CRM around your business
                </p>
                <h2 className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                  Let&apos;s Build a CRM Around Your Business.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/65">
                  Tell us about your sales process, customer workflows, team
                  requirements, and existing business tools. We&apos;ll help
                  you identify the right approach for your custom CRM.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
                >
                  Discuss Your CRM Project
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c]/70 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </ServicePageMotion>
  );
}
