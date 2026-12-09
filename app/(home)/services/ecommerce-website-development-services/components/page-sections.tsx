import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  Code2,
  CreditCard,
  Factory,
  FileCheck2,
  Flower2,
  Gauge,
  Handshake,
  House,
  Layers3,
  Mail,
  MessageCircle,
  PackageCheck,
  Paintbrush,
  Search,
  Settings2,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Truck,
  Utensils,
  WalletCards,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const serviceCards: {
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  color: string;
}[] = [
  {
    title: "Custom ecommerce design",
    description:
      "A storefront shaped around your products, customers, and the way your brand should feel online.",
    tags: ["Storefront", "UX"],
    icon: Paintbrush,
    color: "border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#f06b8b]",
  },
  {
    title: "Shopify development",
    description:
      "A managed Shopify store configured around your catalogue, checkout, and daily operations.",
    tags: ["Shopify", "Store setup"],
    icon: ShoppingBag,
    color: "border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#f06b8b]",
  },
  {
    title: "WooCommerce development",
    description:
      "A flexible WordPress shop with the product structure and extensions your business needs.",
    tags: ["WordPress", "WooCommerce"],
    icon: Boxes,
    color: "border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#f06b8b]",
  },
  {
    title: "Custom ecommerce development",
    description:
      "Purpose-built storefronts and workflows for requirements that do not fit an off-the-shelf setup.",
    tags: ["Custom build", "Integrations"],
    icon: Code2,
    color: "border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#f06b8b]",
  },
  {
    title: "B2B and wholesale ecommerce",
    description:
      "Buying journeys designed for trade accounts, bulk orders, and business-specific product access.",
    tags: ["Wholesale", "B2B"],
    icon: Workflow,
    color: "border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#f06b8b]",
  },
  {
    title: "Ecommerce redesign",
    description:
      "A considered refresh of your existing store's structure, product pages, and shopping experience.",
    tags: ["Store audit", "Redesign"],
    icon: Gauge,
    color: "border border-[#d3325c]/30 bg-[#d3325c]/10 text-[#f06b8b]",
  },
];

const storeFeatures: { title: string; description: string; icon: LucideIcon }[] =
  [
    {
      title: "Product catalogue",
      description: "Organized product details, variants, and collections.",
      icon: PackageCheck,
    },
    {
      title: "Search and filters",
      description: "Useful ways for shoppers to narrow down the range.",
      icon: Search,
    },
    {
      title: "Cart and checkout",
      description: "A clear path from product selection to order placement.",
      icon: ShoppingCart,
    },
    {
      title: "Payments",
      description: "Payment options selected for your provider and market.",
      icon: CreditCard,
    },
    {
      title: "Orders and inventory",
      description: "Store workflows for stock visibility and order handling.",
      icon: Boxes,
    },
    {
      title: "Shipping",
      description: "Delivery options and shipping updates for customers.",
      icon: Truck,
    },
    {
      title: "Responsive shopping",
      description: "A considered experience across mobile and desktop.",
      icon: Smartphone,
    },
    {
      title: "Analytics",
      description: "Event tracking planned around useful store actions.",
      icon: BarChart3,
    },
  ];

const processSteps = [
  {
    number: "01",
    title: "Discovery and planning",
    description:
      "We clarify the audience, catalogue, platform needs, and practical project scope.",
    icon: Search,
  },
  {
    number: "02",
    title: "UI/UX design",
    description:
      "We map the storefront and shape product discovery, detail pages, and checkout.",
    icon: Paintbrush,
  },
  {
    number: "03",
    title: "Website development",
    description:
      "We build the agreed store experience and prepare the product administration flow.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Integration and testing",
    description:
      "We verify the agreed payment, shipping, and store workflows before launch.",
    icon: Settings2,
  },
  {
    number: "05",
    title: "Launch and handover",
    description:
      "We prepare the release and help your team get familiar with store management.",
    icon: PackageCheck,
  },
];

const industries: {
  name: string;
  note: string;
  icon: LucideIcon;
  tone: string;
}[] = [
  {
    name: "Fashion and apparel",
    note: "Collections, sizes, and variants",
    icon: Shirt,
    tone: "bg-white/[0.04]",
  },
  {
    name: "Beauty and cosmetics",
    note: "Routines, shades, and discovery",
    icon: Flower2,
    tone: "bg-white/[0.04]",
  },
  {
    name: "Food and FMCG",
    note: "Everyday ranges and repeat orders",
    icon: Utensils,
    tone: "bg-white/[0.04]",
  },
  {
    name: "Electronics and accessories",
    note: "Specifications and product options",
    icon: Smartphone,
    tone: "bg-white/[0.04]",
  },
  {
    name: "Home and lifestyle",
    note: "Room-led browsing and inspiration",
    icon: House,
    tone: "bg-white/[0.04]",
  },
  {
    name: "Wholesale and manufacturing",
    note: "Trade catalogues and bulk buying",
    icon: Factory,
    tone: "bg-white/[0.04]",
  },
];

const strengths = [
  {
    title: "Built around your operation",
    description:
      "The catalogue, platform, and workflows begin with how your business actually works.",
    icon: Settings2,
  },
  {
    title: "Designed for customers",
    description:
      "Clear product information and considered navigation make shopping easier to follow.",
    icon: ShoppingBag,
  },
  {
    title: "Support from plan to launch",
    description:
      "Design, development, testing, and handover are treated as connected stages.",
    icon: Handshake,
  },
  {
    title: "Room to grow",
    description:
      "The technical approach considers your catalogue, integrations, and future needs.",
    icon: Layers3,
  },
  {
    title: "Open communication",
    description:
      "Decisions, scope, and milestones are discussed clearly throughout the project.",
    icon: MessageCircle,
  },
  {
    title: "Practical post-launch help",
    description:
      "Support options can be planned for maintenance and the next round of improvements.",
    icon: FileCheck2,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div data-reveal className="mb-10 max-w-3xl sm:mb-14">
      <p
        className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#d3325c]"
      >
        {eyebrow}
      </p>
      <h2
        className="font-kumbh text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {description && (
        <p
          className="mt-4 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
        >
          {description}
        </p>
      )}
    </div>
  );
}

function CommerceMockup() {
  const projects = [
    {
      name: "Yash Organics",
      domain: "yassh.co.in",
      url: "https://yassh.co.in",
      image: "/images/ecommerce/yassh-organics.webp",
      featured: true,
    },
    {
      name: "Doctor Mattresses",
      domain: "doctormattresses.com",
      url: "https://doctormattresses.com",
      image: "/images/ecommerce/doctor-mattresses.webp",
      featured: false,
    },
  ];

  return (
    <div
      data-hero-visual
      role="group"
      aria-label="Ecommerce websites developed by Bindzo8"
      className="relative mx-auto min-h-[440px] w-full max-w-[650px] sm:min-h-[520px] xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:min-h-[600px] xl:self-center"
    >
      <div className="pointer-events-none absolute -right-5 top-10 h-56 w-56 rounded-full bg-[#d3325c]/20 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute left-0 top-0 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#111116]/95 px-3 py-2 text-[10px] font-medium tracking-wide text-white/80 shadow-xl backdrop-blur sm:px-4 sm:text-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d3325c]" />
        BUILT FOR REAL BUSINESSES
      </div>

      {projects.map((project) => (
        <article
          key={project.domain}
          className={`absolute overflow-hidden rounded-2xl border border-white/15 bg-[#111116] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.55)] transition-transform duration-500 sm:rounded-3xl sm:p-3 ${
            project.featured
              ? "right-0 top-8 z-10 w-[88%] sm:top-8 sm:w-[84%]"
              : "bottom-0 left-0 z-20 w-[57%] sm:w-[52%]"
          }`}
        >
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} ecommerce website`}
            className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c] sm:rounded-2xl"
          >
            <div className="mb-2 flex items-center gap-1.5 px-1 sm:mb-3">
              <span className="h-2 w-2 rounded-full bg-[#d3325c]" />
              <span className="h-2 w-2 rounded-full bg-white/35" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 truncate text-[9px] text-white/55 sm:text-[10px]">
                {project.domain}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto h-3.5 w-3.5 shrink-0 text-white/45 transition-colors group-hover:text-white"
              />
            </div>
            <div
              className={`relative overflow-hidden rounded-lg bg-white sm:rounded-xl ${
                project.featured ? "aspect-[1.12]" : "aspect-[1.08]"
              }`}
            >
              <Image
                src={project.image}
                alt={`${project.name} ecommerce website`}
                fill
                sizes={
                  project.featured
                    ? "(max-width: 640px) 82vw, 520px"
                    : "(max-width: 640px) 52vw, 320px"
                }
                preload={project.featured}
                fetchPriority={project.featured ? "high" : undefined}
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-2.5 sm:pt-3">
              <p
                className={`truncate font-semibold text-white ${
                  project.featured ? "text-xs sm:text-sm" : "text-[10px] sm:text-xs"
                }`}
              >
                {project.name}
              </p>
              {project.featured && (
                <span className="shrink-0 text-[9px] text-white/50 sm:text-[10px]">
                  Ecommerce
                </span>
              )}
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="overview"
      className="relative isolate overflow-hidden bg-[#05050a] px-5 pb-20 pt-32 text-white sm:px-8 sm:pt-36 md:pb-28 xl:min-h-[780px] xl:pt-44"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_40%,rgba(211,50,92,0.2),transparent_34%),radial-gradient(ellipse_at_90%_78%,rgba(211,50,92,0.1),transparent_28%)]" />
      <div className="mx-auto grid max-w-7xl items-start gap-7 xl:grid-cols-[0.92fr_1.08fr] xl:items-center xl:gap-10">
        <div
          data-hero-copy
          className="max-w-2xl xl:col-start-1 xl:row-start-1"
        >
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#d3325c]">
            <span className="h-px w-8 bg-[#d3325c]" />
            Ecommerce design &amp; development
          </p>
          <h1 className="font-kumbh text-[clamp(2.65rem,7vw,5.25rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-white">
            Turn your products into an online business that sells.
          </h1>
        </div>

        <CommerceMockup />

        <div
          data-hero-copy
          className="max-w-2xl xl:col-start-1 xl:row-start-2"
        >
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Launch a powerful ecommerce website designed to showcase your
            products, make shopping simple, and help turn visitors into
            customers. From storefront design to secure payments and order
            management, we build online stores ready for your business to grow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#d3325c]/20 transition-colors hover:bg-[#b9274d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
            >
              Start your ecommerce project
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
            >
              Explore our services
            </Link>
          </div>
          <ul className="mt-9 grid max-w-xl grid-cols-2 gap-x-5 gap-y-3 text-xs text-white/70 sm:grid-cols-4 sm:text-[11px]">
            {[
              "Custom store design",
              "Mobile-first experience",
              "Secure payment options",
              "SEO-ready foundations",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d3325c]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      title: "Hard to find the right product",
      description:
        "Clear categories, useful search, and considered filters help customers browse a growing catalogue.",
      icon: Search,
    },
    {
      title: "Too much friction before checkout",
      description:
        "Product pages with the right details and a straightforward checkout give shoppers a clearer next step.",
      icon: ShoppingCart,
    },
    {
      title: "Store work spread across tools",
      description:
        "A planned workflow can connect products, payments, stock, delivery, and order handling.",
      icon: Workflow,
    },
  ];

  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A better store experience"
          title="Your products deserve more than just a website."
          description="A useful ecommerce site helps shoppers discover products, understand what they are buying, and complete an order—while giving your team a clearer way to run the store."
        />
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {problems.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              data-reveal
              className="rounded-2xl border border-white/10 border-t-2 border-t-[#d3325c] bg-white/[0.03] p-6 transition-colors hover:bg-white/[0.06] sm:p-8"
            >
              <span className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl border border-[#d3325c]/25 bg-[#d3325c]/10 text-[#d3325c]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="font-kumbh text-xl font-semibold tracking-tight sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/60">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Ecommerce development services"
          title="Complete ecommerce solutions for every business."
          description="Whether you are launching your first online store or improving an existing business, we shape the solution around your products, customers, and goals."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map(({ title, description, tags, icon: Icon, color }) => (
            <article
              key={title}
              data-reveal
              className="group flex min-h-64 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#d3325c]/40 hover:bg-white/[0.06] sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 text-white/45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d3325c] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-7 font-kumbh text-xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/60">
                {description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium text-white/60"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Link
          href="/contact"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#d3325c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b9274d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
        >
          Find the right ecommerce solution
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="bg-[#05050a] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Store functionality"
          title="Everything your online store needs to sell."
          description="A connected foundation for the storefront, the customer journey, and the daily work behind each order."
        />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
          <div
            data-reveal
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white sm:p-7"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#d3325c]/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs text-white/55">Store workspace</p>
                  <p className="mt-1 text-sm font-semibold">Daily overview</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d3325c] text-white">
                  <Store aria-hidden="true" className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ["Catalogue", "Products and variants"],
                  ["Orders", "Status and fulfilment"],
                  ["Payments", "Checkout options"],
                  ["Delivery", "Shipping workflows"],
                ].map(([label, detail]) => (
                  <div
                    key={label}
                    className="min-h-24 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="mt-2 text-[11px] leading-5 text-white/55">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-4 text-xs text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#d3325c]" />
                Plan the workflow around your store
              </div>
            </div>
          </div>

          <ul className="grid gap-x-8 sm:grid-cols-2">
            {storeFeatures.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                data-reveal
                className="flex gap-4 border-b border-white/10 py-5"
              >
                <span className="mt-0.5 text-[#d3325c]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/60">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PlatformsSection() {
  const platforms = [
    {
      name: "Shopify",
      label: "Managed platform",
      description:
        "A hosted commerce platform for teams looking for managed store operations and a wide app ecosystem.",
      icon: ShoppingBag,
      mark: "S",
    },
    {
      name: "WooCommerce",
      label: "WordPress flexibility",
      description:
        "A WordPress-based option with extensions and room to tailor the store to your content and workflows.",
      icon: Boxes,
      mark: "W",
    },
    {
      name: "Next.js and custom",
      label: "Tailored storefront",
      description:
        "A custom approach for businesses with specialized storefront experiences or integration needs.",
      icon: Code2,
      mark: "N",
    },
  ];

  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Platforms and technology"
          title="Built on the right technology for your business."
          description="The right platform depends on catalogue size, budget, customization, operations, and the plans you have for the store. We help you weigh those needs before choosing."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {platforms.map(({ name, label, description, icon: Icon, mark }) => (
            <article
              key={name}
              data-reveal
              className="flex min-h-64 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#d3325c]/40 hover:bg-white/[0.06] sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d3325c]/30 bg-[#d3325c]/10 font-kumbh text-xl font-semibold text-[#d3325c]">
                  {mark}
                </span>
                <div>
                  <h3 className="font-kumbh text-xl font-semibold">{name}</h3>
                  <p className="mt-0.5 text-xs text-white/50">{label}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-7 text-white/60">
                {description}
              </p>
              <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium text-[#d3325c]">
                <Icon aria-hidden="true" className="h-4 w-4" />
                Considered against your requirements
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntegrationsSection() {
  const connections = [
    { label: "Payments", icon: WalletCards },
    { label: "Shipping", icon: Truck },
    { label: "Inventory", icon: Boxes },
    { label: "Customer updates", icon: Mail },
    { label: "Analytics", icon: BarChart3 },
  ];

  return (
    <section className="bg-[#05050a] px-5 py-20 text-white sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Store integrations"
            title="Connect your store to your entire business."
            description="We plan the connections that make sense for your setup, then scope each provider and workflow before implementation."
          />
          <p className="max-w-xl text-sm leading-7 text-white/60">
            Payment providers such as Razorpay and Cashfree, shipping services
            such as Shiprocket, inventory tools, email or WhatsApp notifications,
            and analytics can be evaluated for compatibility and approval.
          </p>
        </div>
        <div
          data-reveal
          aria-hidden="true"
          className="relative flex min-h-80 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-10"
        >
          <div className="absolute inset-x-8 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#d3325c]/50 to-transparent md:block" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d3325c]/50 bg-[#d3325c]/10 text-[#d3325c]">
            <Store aria-hidden="true" className="h-7 w-7" />
          </div>
          <p className="mt-3 text-xs font-semibold">Your online store</p>
          <ul className="relative mt-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
            {connections.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 text-center"
              >
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 text-[#d3325c]"
                />
                <span className="text-[11px] text-white/75">{label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-[11px] leading-5 text-white/45">
            Integration options depend on your platform, provider, and account
            approval.
          </p>
        </div>
      </div>
    </section>
  );
}

function GrowthSection() {
  const capabilities = [
    "Technical ecommerce SEO foundations",
    "Product and category metadata",
    "Structured data where it applies",
    "Sitemap and canonical setup",
    "Optimized product imagery",
    "Conversion-focused shopping journeys",
    "Analytics and ecommerce event planning",
    "Campaign landing-page readiness",
  ];

  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="SEO and conversion foundations"
            title="Build an ecommerce website ready for growth."
            description="A fast, understandable store gives search engines and shoppers a clearer way to explore your products. The foundations are planned for your content and goals—not a promise of rankings or sales."
          />
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {capabilities.map((item) => (
              <li
                key={item}
                data-reveal
                className="flex items-start gap-3 text-sm leading-6 text-white/70"
              >
                <Check
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-[#d3325c]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          aria-hidden="true"
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-xs text-white/50">Store health</p>
              <p className="mt-1 font-kumbh text-lg font-semibold">
                Measurement plan
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3325c]/10 text-[#d3325c]">
              <BarChart3 aria-hidden="true" className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-5 space-y-4">
            {[
              ["Product discovery", "Search, category and product views"],
              ["Shopping intent", "Add-to-cart and checkout events"],
              ["Order journey", "Purchase confirmation and attribution"],
            ].map(([title, description], index) => (
              <div
                key={title}
                className="flex items-start gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#d3325c]/10 text-[10px] font-semibold text-[#d3325c]">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-5 text-white/45">
            Tracking is configured only when included in the agreed scope and
            connected to your analytics accounts.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-[#05050a] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A clear process"
          title="From business idea to online store launch."
          description="A shared sequence keeps decisions visible—from the first requirements conversation through testing and handover."
        />
        <ol className="relative grid gap-7 border-l border-[#d3325c]/35 pl-6 sm:gap-8 md:grid-cols-5 md:gap-4 md:border-l-0 md:border-t md:pl-0">
          {processSteps.map(
            ({ number, title, description, icon: Icon }, index) => (
              <li
                key={number}
                data-reveal
                className="relative md:pt-7"
              >
                <span className="absolute -left-[1.9rem] top-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#d3325c]/50 bg-[#05050a] text-[10px] font-semibold text-[#d3325c] md:-top-4 md:left-0">
                  {number}
                </span>
                <span className="mb-4 hidden h-9 w-9 items-center justify-center rounded-xl border border-[#d3325c]/25 bg-[#d3325c]/10 text-[#d3325c] md:flex">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="font-kumbh text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {description}
                </p>
                {index === processSteps.length - 1 && (
                  <span className="sr-only">Final step</span>
                )}
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="bg-[#08080d] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Built for different catalogues"
          title="Online stores tailored to your industry."
          description="Product details, buying patterns, and fulfilment all differ. We shape the store structure to match what your customers need to browse and buy."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {industries.map(({ name, note, icon: Icon, tone }) => (
            <article
              key={name}
              data-reveal
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[#d3325c]/40"
            >
              <div
                className={`flex aspect-[1.4] items-center justify-center ${tone} transition-colors duration-300 group-hover:bg-[#d3325c]/10`}
              >
                <Icon
                  aria-hidden="true"
                  className="h-12 w-12 text-[#d3325c] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none sm:h-16 sm:w-16"
                  strokeWidth={1}
                />
              </div>
              <div className="p-3 sm:p-5">
                <h3 className="font-kumbh text-sm font-semibold leading-snug sm:text-lg">
                  {name}
                </h3>
                <p className="mt-1 hidden text-xs leading-5 text-white/55 sm:block">
                  {note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="bg-[#05050a] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A practical technology partner"
          title="A technology partner focused on your business."
          description="The goal is not technology for its own sake. It is a store your team can use and your customers can understand."
        />
        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              data-reveal
              className="flex gap-4 border-t border-white/10 py-6"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#d3325c]/25 bg-[#d3325c]/10 text-[#d3325c]">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-kumbh text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#08080d] px-5 py-20 text-white sm:px-8 md:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_70%,rgba(211,50,92,0.22),transparent_42%),radial-gradient(ellipse_at_88%_20%,rgba(211,50,92,0.12),transparent_35%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1fr_auto]">
        <div data-reveal className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#d3325c]">
            Ready when you are
          </p>
          <h2 className="font-kumbh text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s build your next online store.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Have a product to sell or an existing store to improve? Let&apos;s
            discuss your requirements and create an ecommerce website that fits
            your business goals.
          </p>
        </div>
        <div data-reveal className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d3325c] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#d3325c]/20 transition-colors hover:bg-[#b9274d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
          >
            Start your project
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d3325c] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3325c]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Request a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function EcommercePageSections() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <FeaturesSection />
      <PlatformsSection />
      <IntegrationsSection />
      <GrowthSection />
      <ProcessSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <FinalCTASection />
    </>
  );
}
