"use client";

import NextImage from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  CircleCheck,
  Code2,
  Crosshair,
  Factory,
  FileCheck2,
  FileText,
  Image,
  Layers3,
  Megaphone,
  MousePointerClick,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  TestTube2,
  TrendingUp,
  Users,
  UsersRound,
  Wallet,
  Workflow,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { getFAQSchema, getServiceSchema } from "@/components/seo/Schemas";
import ServiceFAQAccordion from "./service-faq-accordion";
import ServicePageMotion from "./service-page-motion";
import type { PendingService } from "./pending-service-content";

const serviceIconMap: Record<string, LucideIcon> = {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  BriefcaseBusiness,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  CircleCheck,
  Code2,
  Crosshair,
  Factory,
  FileCheck2,
  FileText,
  Image,
  Layers3,
  Megaphone,
  MousePointerClick,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  TestTube2,
  TrendingUp,
  Users,
  UsersRound,
  Wallet,
  Workflow,
};

function resolveServiceIcon(iconName?: string): LucideIcon {
  return serviceIconMap[iconName ?? ""] ?? Workflow;
}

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
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#d3325c]">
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

function ERPTrustStrip() {
  const items = [
    "Built Around Your Workflows",
    "Secure & Scalable Architecture",
    "Seamless Business Integrations",
  ];

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {items.map((item) => (
        <div
          key={item}
          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70"
        >
          {item}
        </div>
      ))}
    </div>
  );
}

function ERPCapabilityStrip() {
  const items = [
    { label: "Finance & Accounting", icon: Wallet },
    { label: "Inventory Management", icon: Boxes },
    { label: "Manufacturing & MRP", icon: Factory },
    { label: "HR & Payroll", icon: Users },
    { label: "Procurement", icon: ShoppingCart },
    { label: "Business Intelligence", icon: BarChart3 },
  ];

  return (
    <section className="border-y border-white/[0.06] bg-[#0c0c10] px-5 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-3 md:flex-nowrap md:gap-0">
          {items.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm font-medium text-white/75 md:border-0 md:bg-transparent md:px-6 md:py-0"
            >
              <Icon aria-hidden="true" className="h-4 w-4 text-[#f06b8b]" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ERPOverviewDiagram() {
  const nodes = [
    { label: "Finance", x: 8, y: 46 },
    { label: "Inventory", x: 24, y: 18 },
    { label: "Sales", x: 50, y: 10 },
    { label: "Procurement", x: 74, y: 22 },
    { label: "Production", x: 88, y: 48 },
    { label: "HR", x: 70, y: 78 },
    { label: "Analytics", x: 32, y: 82 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div className="relative aspect-square rounded-[2rem] border border-white/10 bg-[#111116] p-6 shadow-2xl shadow-black/30">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <path d="M50 50 L22 28" stroke="rgba(211,50,92,0.7)" strokeWidth="1.2" fill="none" />
          <path d="M50 50 L36 18" stroke="rgba(211,50,92,0.5)" strokeWidth="1.2" fill="none" />
          <path d="M50 50 L64 18" stroke="rgba(211,50,92,0.5)" strokeWidth="1.2" fill="none" />
          <path d="M50 50 L80 28" stroke="rgba(211,50,92,0.7)" strokeWidth="1.2" fill="none" />
          <path d="M50 50 L78 54" stroke="rgba(211,50,92,0.7)" strokeWidth="1.2" fill="none" />
          <path d="M50 50 L70 78" stroke="rgba(211,50,92,0.7)" strokeWidth="1.2" fill="none" />
          <path d="M50 50 L32 82" stroke="rgba(211,50,92,0.7)" strokeWidth="1.2" fill="none" />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#d3325c]/40 bg-[#d3325c]/10 text-center shadow-[0_0_30px_rgba(211,50,92,0.18)]">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f06b8b]">ERP</div>
              <div className="mt-1 text-sm font-bold text-white">Core</div>
            </div>
          </div>
        </div>

        {nodes.map(({ label, x, y }) => (
          <div
            key={label}
            className="absolute rounded-full border border-white/10 bg-[#15151b] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/80 shadow-lg"
            style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function ERPModulesSection() {
  const modules = [
    {
      title: "Financial Management",
      icon: Wallet,
      summary: "General ledger, AP/AR, GST-ready invoicing, and cash visibility.",
      features: [
        "General ledger and chart of accounts",
        "Accounts payable and receivable",
        "GST-ready invoicing and reporting",
        "Payment reconciliation and bank visibility",
      ],
    },
    {
      title: "Inventory & Warehouse",
      icon: Boxes,
      summary: "Real-time stock control across warehouses, reorder planning, and movement tracking.",
      features: [
        "Real-time stock visibility",
        "Multi-warehouse management",
        "Barcode and QR tracking",
        "Automated reorder alerts",
      ],
    },
    {
      title: "Manufacturing & MRP",
      icon: Factory,
      summary: "Production scheduling, material planning, and quality workflows.",
      features: [
        "Production planning and routing",
        "Bill of materials and MRP",
        "Work-in-progress tracking",
        "Quality control checkpoints",
      ],
    },
    {
      title: "HR & Payroll",
      icon: Users,
      summary: "Employee records, attendance, payroll, and role-based permission controls.",
      features: [
        "Employee records and attendance",
        "Leave and payroll workflows",
        "Role-based access control",
        "Business policy enforcement",
      ],
    },
    {
      title: "Sales & Procurement",
      icon: ShoppingCart,
      summary: "Quote-to-order workflows, vendor oversight, and approval automation.",
      features: [
        "Quote-to-order tracking",
        "Purchase orders and vendor records",
        "Sales pipeline visibility",
        "Approval-based procurement flows",
      ],
    },
    {
      title: "Business Intelligence",
      icon: BarChart3,
      summary: "Executive dashboards and operational reporting across departments.",
      features: [
        "Cross-department KPI dashboards",
        "Trend analysis and forecasting",
        "Executive reporting",
        "Operational insights for decisions",
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeModule = modules[activeIndex];

  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="ERP modules"
          title="Everything Your Business Needs. One Connected Platform."
          description="Explore the modules that can be tailored to your operational workflows, business rules, and reporting requirements."
          centered
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {modules.map(({ title, icon: Icon, summary }, index) => (
            <button
              key={title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group rounded-[1.5rem] border p-5 text-left transition-all duration-300 ${
                activeIndex === index
                  ? "border-[#d3325c]/60 bg-[#121218] shadow-lg shadow-[#d3325c]/10"
                  : "border-white/10 bg-[#101016] hover:border-[#d3325c]/35 hover:bg-[#121218]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-white/35 transition-transform group-hover:translate-x-1" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{summary}</p>
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-[#111116] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f06b8b]">Active module</p>
              <h3 className="mt-3 text-2xl font-bold text-white">{activeModule.title}</h3>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-[#d3325c]/25 bg-[#d3325c]/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#f6bfd0]">
              <Layers3 aria-hidden="true" className="h-4 w-4" />
              Custom workflow ready
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#0b0b0d] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-sm font-semibold text-white">Module overview</span>
                <activeModule.icon aria-hidden="true" className="h-5 w-5 text-[#f5b546]" />
              </div>
              <ul className="mt-4 space-y-3">
                {activeModule.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-white/70">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#f5b546]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-[#0b0b0d] p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Business impact</span>
                <ShieldCheck aria-hidden="true" className="h-5 w-5 text-[#f06b8b]" />
              </div>
              <div className="space-y-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/45">Workflow clarity</div>
                  <div className="mt-2 text-xl font-bold text-white">Higher</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/45">Operational control</div>
                  <div className="mt-2 text-xl font-bold text-white">Better</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-white/45">Visibility</div>
                  <div className="mt-2 text-xl font-bold text-white">Real-time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ERPComparisonSection() {
  const customPoints = [
    "Workflows tailored to your business",
    "Greater control over feature priorities",
    "Custom integrations with existing systems",
    "Flexible deployment options",
    "Greater control over application architecture and data access",
  ];

  const offShelfPoints = [
    "Standardized workflows",
    "Vendor-defined feature availability",
    "Potential recurring license costs",
    "Integrations dependent on vendor capabilities",
    "Greater dependence on vendor release schedules",
  ];

  return (
    <section className="border-y border-white/[0.06] bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Custom ERP vs. off-the-shelf software"
          title="Why Businesses Choose Custom ERP Development"
          description="The right answer depends on your operational complexity, integrations, compliance needs, and long-term flexibility requirements."
          centered
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-[#d3325c]/25 bg-[#111116] p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                <Workflow aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-2xl font-bold text-white">Custom ERP</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {customPoints.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/75">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#f5b546]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#111116] p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-white/80">
                <Building2 aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-2xl font-bold text-white">Off-the-shelf ERP</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {offShelfPoints.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/70">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-white/50" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ERPArchitectureSection() {
  const layers = [
    "User Experience — Web dashboards and mobile applications",
    "Application Layer — Business logic and ERP modules",
    "Integration Layer — REST APIs and third-party connectors",
    "Data Layer — Relational databases, caching, and reporting",
    "Infrastructure Layer — Cloud, containerisation, monitoring, and deployment",
  ];

  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technical architecture"
          title="Engineered for Performance, Security, and Scale"
          description="A reliable ERP platform depends on clear architecture, secure access, clean integrations, and a scalable foundation."
        />

        <div className="rounded-[2rem] border border-white/10 bg-[#111116] p-6 sm:p-8">
          <div className="grid gap-4 lg:grid-cols-5">
            {layers.map((layer, index) => (
              <div
                key={layer}
                className="rounded-[1.5rem] border border-white/10 bg-[#0b0b0d] p-4"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#d3325c]/10 text-[#f06b8b]">
                  {index + 1}
                </div>
                <p className="text-sm leading-6 text-white/75">{layer}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'Cloud'].map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ERPProcessTimeline() {
  const steps = [
    "Discovery & Business Process Mapping",
    "System Architecture & UI/UX Design",
    "Agile Development",
    "Integrations & Data Migration",
    "Quality Assurance & User Acceptance Testing",
    "Deployment & Team Onboarding",
    "Continuous Improvement",
  ];

  return (
    <section className="border-y border-white/[0.06] bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="ERP development process"
          title="From Business Requirements to a Connected ERP"
          description="Work in clear stages, keep decision-making visible, and deliver business-critical software with measurable milestones."
        />

        <div className="grid gap-4 lg:grid-cols-7">
          {steps.map((step, index) => (
            <div key={step} className="rounded-[1.5rem] border border-white/10 bg-[#111116] p-4">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d3325c]/10 text-sm font-bold text-[#f06b8b]">
                  {index + 1}
                </span>
                <FileText aria-hidden="true" className="h-4 w-4 text-white/30" />
              </div>
              <p className="mt-4 text-sm leading-6 text-white/75">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PendingServicePage({
  service,
}: {
  service: PendingService;
}) {
  const galleryImages = service.gallery ?? [];
  const resolvedCapabilities = service.capabilities.map((item) => ({
    ...item,
    icon: resolveServiceIcon(item.icon),
  }));
  const resolvedProcess = service.process.map((item) => ({
    ...item,
    icon: resolveServiceIcon(item.icon),
  }));

  return (
    <ServicePageMotion>
      <main className="overflow-hidden bg-[#05050a] font-kumbh text-white selection:bg-[#d3325c] selection:text-white">
        <JsonLd
          data={getServiceSchema(service.title, service.description)}
        />
        <JsonLd data={getFAQSchema(service.faqs)} />

        <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-36 md:pb-28 xl:min-h-[720px] xl:pt-40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_35%,rgba(211,50,92,0.17),transparent_38%),radial-gradient(ellipse_at_8%_85%,rgba(245,181,70,0.06),transparent_28%)]"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-12 xl:grid-cols-[0.95fr_1.05fr] xl:gap-10">
            <div className="max-w-2xl">
              <p
                data-hero-item
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d3325c]/25 bg-[#d3325c]/10 px-4 py-2 text-xs font-semibold text-[#f06b8b]"
              >
                {service.eyebrow}
              </p>
              <h1
                data-hero-item
                className="text-balance text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {service.headline}
              </h1>
              <p
                data-hero-item
                className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
              >
                {service.description}
              </p>
              <div
                data-hero-item
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] hover:shadow-[#d3325c]/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
                >
                  Discuss your project
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c]/70 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
                >
                  Explore the service
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
              <ul
                data-hero-item
                className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/65"
              >
                {service.heroPoints.map((point) => (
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

            <div
              data-hero-visual
              className="relative mx-auto w-full max-w-[560px]"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-full bg-[#d3325c]/15 blur-3xl sm:-inset-12"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111116] p-4 shadow-2xl shadow-black/40 sm:p-6">
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#111116]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.07),transparent_60%)]" />
                  <NextImage
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 560px"
                    className="object-contain p-8 sm:p-12"
                  />
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#08080d]/90 px-4 py-3 backdrop-blur sm:inset-x-6 sm:bottom-6 sm:px-5">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f06b8b]">
                      Bindzo 8
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-white">
                      {service.title}
                    </p>
                  </div>
                  <CircleCheck
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#f5b546]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading
              eyebrow={service.title}
              title={service.introTitle}
              description={service.intro}
            />
            <div
              data-reveal
              className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d3325c]">
                    Project focus
                  </p>
                  <h3 className="mt-2 text-lg font-bold sm:text-xl">
                    Clear work, useful outcomes
                  </h3>
                </div>
                <CircleCheck
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-[#f5b546]"
                />
              </div>
              <ul className="mt-6 space-y-4">
                {service.heroPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-6 text-white/70"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[#f06b8b]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-6 text-white/45">
                Scope, deliverables, timing, and platform access are agreed
                around your project requirements.
              </p>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={`Our ${service.title.toLowerCase()} services`}
              title={`How we can help with ${service.title.toLowerCase()}`}
              description="Choose the support that fits your goals, existing setup, and next step."
              centered
            />
            <div
              data-reveal-group
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {resolvedCapabilities.map(({ title, description, icon: Icon }) => (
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
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="The process"
              title="A clear path from first conversation to delivery."
              description="The details vary by project, but the work stays collaborative, visible, and grounded in agreed priorities."
            />
            <ol
              data-reveal-group
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {resolvedProcess.map(({ title, description, icon: Icon }, index) => (
                <li
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#f06b8b]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-white/35">
                      {String(index + 1).padStart(2, "0")}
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

        <ServiceFAQAccordion
          serviceTitle={service.title}
          faqs={service.faqs}
        />

        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div
            data-reveal
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#101016] px-6 py-12 sm:px-10 sm:py-16 lg:px-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(211,50,92,0.2),transparent_45%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-semibold text-[#f06b8b]">
                  Ready to get started?
                </p>
                <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                  Let&apos;s talk about your {service.title.toLowerCase()} project.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/65">
                  Share what you are working on and we&apos;ll help you map a
                  sensible next step.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#d3325c]/20 transition-all hover:-translate-y-0.5 hover:bg-[#bb284f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b546]"
              >
                Contact our team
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
