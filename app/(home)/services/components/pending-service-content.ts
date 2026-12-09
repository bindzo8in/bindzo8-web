import type { Metadata } from "next";

export type PendingServiceFAQ = {
  question: string;
  answer: string;
};

export type PendingService = {
  slug: string;
  title: string;
  metadataTitle: string;
  description: string;
  eyebrow: string;
  headline: string;
  introTitle: string;
  intro: string;
  image: string;
  imageAlt: string;
  gallery?: string[];
  heroPoints: string[];
  capabilities: {
    title: string;
    description: string;
    icon: string;
  }[];
  process: {
    title: string;
    description: string;
    icon: string;
  }[];
  faqs: PendingServiceFAQ[];
};

export const pendingServices = {
  "software-development": {
    slug: "software-development",
    title: "Software Development",
    metadataTitle: "Custom Software, CRM, ERP & Desktop App Development | Bindzo 8",
    description:
      "Plan and build custom software, CRM systems, ERP solutions, and native desktop applications for Windows, macOS, and Linux around your team's workflows and business goals.",
    eyebrow: "Custom software, CRM, ERP & desktop development",
    headline: "Software built around the way your business works.",
    introTitle: "Make your next idea useful, usable, and ready to grow.",
    intro:
      "We turn business requirements into practical software: CRM tools for customer relationships, ERP systems for connected business operations, and native desktop apps for Windows, macOS, and Linux. Each project starts with clear scope and user journeys, then moves through dependable engineering and a delivery plan that leaves room to improve.",
    image: "/home_service_icons/software-development.webp",
    imageAlt: "Illustration of a software developer working across digital products",
    heroPoints: [
      "Web and mobile applications",
      "CRM and ERP solutions",
      "Windows, macOS, and Linux apps",
      "Integrations and improvements",
    ],
    capabilities: [
      {
        title: "Product discovery",
        description:
          "Map user needs, business goals, and constraints into a clear brief, priorities, and a practical first release.",
        icon: "Search",
      },
      {
        title: "Web application development",
        description:
          "Build responsive web experiences and business applications around the tasks your customers and team need to complete.",
        icon: "Code2",
      },
      {
        title: "Mobile app development",
        description:
          "Shape an app experience for the right platforms, with a considered interface and a maintainable technical foundation.",
        icon: "Smartphone",
      },
      {
        title: "Native desktop software",
        description:
          "Build desktop applications for Windows, macOS, and Linux, with workflows, platform requirements, installation, and updates considered as part of the project scope.",
        icon: "Code2",
      },
      {
        title: "CRM development",
        description:
          "Create customer relationship tools to organize leads, manage sales pipelines, track interactions, and connect customer data with your existing workflows.",
        icon: "UsersRound",
      },
      {
        title: "ERP development",
        description:
          "Bring business operations into a connected system, with modules and integrations planned around the processes your teams actually use.",
        icon: "Workflow",
      },
      {
        title: "Integrations and enhancements",
        description:
          "Connect the tools you already use, improve existing software, and plan changes without losing sight of reliability.",
        icon: "Workflow",
      },
    ],
    process: [
      {
        title: "Understand the problem",
        description:
          "Agree the intended users, business outcomes, existing systems, constraints, and what a useful first release should do.",
        icon: "Search",
      },
      {
        title: "Shape the solution",
        description:
          "Prioritize requirements, outline the experience, and align on the architecture, milestones, and acceptance criteria.",
        icon: "Layers3",
      },
      {
        title: "Build and review",
        description:
          "Develop in manageable increments, share working software for feedback, and check quality as features take shape.",
        icon: "Code2",
      },
      {
        title: "Launch and improve",
        description:
          "Prepare for release, support the handover, and use real feedback to plan the next useful improvements.",
        icon: "TrendingUp",
      },
    ],
    faqs: [
      {
        question: "What types of software can you build?",
        answer:
          "We work on custom web applications, mobile apps, internal tools, and integrations. The right scope depends on your users, existing systems, and goals.",
      },
      {
        question: "Can you improve software we already have?",
        answer:
          "Yes. We can review an existing product, identify the highest-priority improvements, and plan changes that fit its current technical setup.",
      },
      {
        question: "Can you develop a CRM system for our business?",
        answer:
          "Yes. We can plan a CRM around your customer journey, such as lead management, sales pipelines, interaction history, reporting, and integrations with your existing tools.",
      },
      {
        question: "Do you build custom ERP solutions?",
        answer:
          "Yes. We can scope an ERP solution around the business operations and teams you need to connect, agree on the right modules and integrations, and deliver it in practical phases.",
      },
      {
        question: "Can you develop desktop software for Windows, macOS, or Linux?",
        answer:
          "Yes. We can plan desktop software for Windows, macOS, Linux, or an agreed combination of platforms. Platform support, installation, updates, and user workflows are defined during project discovery.",
      },
      {
        question: "How do you define the project scope?",
        answer:
          "We start by understanding the problem and intended users, then agree on priorities, acceptance criteria, milestones, and a practical first release.",
      },
      {
        question: "Do you provide support after launch?",
        answer:
          "We can discuss post-launch support and follow-on improvements as part of the project plan, based on your product and team's needs.",
      },
    ],
  },
  "erp-development": {
    slug: "erp-development",
    title: "ERP Development",
    metadataTitle: "Custom ERP Software Development Services | Bindzo 8",
    description:
      "Build a custom ERP system that connects finance, inventory, operations, production, HR, and reporting around your team's actual workflows and growth goals.",
    eyebrow: "Custom ERP software development",
    headline: "Bring every business function onto one connected operating system.",
    introTitle: "A custom ERP designed around how your company actually runs.",
    intro:
      "We design and build ERP platforms that connect your finance, purchasing, inventory, sales, production, and operational processes into one efficient business workflow. Rather than forcing your team into rigid off-the-shelf templates, we create a system that reflects your real business logic, data ownership, and future growth plans.",
    image: "/images/services/erp-development.png",
    imageAlt: "ERP dashboard interface and business workflow overview",
    gallery: [
      "/images/services/erp-development.png",
      "/services_gif/enterprice.gif",
      "/images/services/web-dev/bindzo8-crm-dashboard.webp",
    ],
    heroPoints: [
      "Finance and accounting workflows",
      "Inventory and supply chain visibility",
      "Production and resource planning",
      "HR and operations reporting",
    ],
    capabilities: [
      {
        title: "Financial management",
        description:
          "Create a finance module for accounting, invoicing, payment workflows, budgeting, reporting, and cash-flow visibility across the business.",
        icon: "Activity",
      },
      {
        title: "Inventory and warehouse control",
        description:
          "Track stock, movement, purchase orders, warehouse operations, and replenishment workflows in a central system that matches how you operate.",
        icon: "ShoppingBag",
      },
      {
        title: "Procurement and supply chain",
        description:
          "Connect suppliers, purchase requests, approvals, and delivery timelines into a structured, trackable flow for better decision-making.",
        icon: "Workflow",
      },
      {
        title: "Production and MRP planning",
        description:
          "Support material planning, work orders, production schedules, quality checks, and operational bottleneck monitoring with practical business logic.",
        icon: "Layers3",
      },
      {
        title: "Human resources and payroll",
        description:
          "Manage employee records, attendance, role permissions, payroll processing, and policy-driven access control from one reliable workspace.",
        icon: "UsersRound",
      },
      {
        title: "Reporting and integrations",
        description:
          "Combine data from business functions into dashboards, analytics, and connected systems so leadership gets timely, usable operational insight.",
        icon: "TrendingUp",
      },
    ],
    process: [
      {
        title: "Map your operations",
        description:
          "Understand your current processes, departments, workflows, data sources, and decision points to define a practical ERP scope.",
        icon: "Search",
      },
      {
        title: "Define the modules",
        description:
          "Prioritize modules such as finance, inventory, operations, purchasing, or HR and shape the data model around your needs.",
        icon: "Layers3",
      },
      {
        title: "Build and validate",
        description:
          "Develop the ERP in focused phases, connect integrations, and review live workflows with stakeholders before scale-up.",
        icon: "Code2",
      },
      {
        title: "Launch and improve",
        description:
          "Deploy the system with training, governance, and a roadmap for future modules, automation, and operational improvements.",
        icon: "TrendingUp",
      },
    ],
    faqs: [
      {
        question: "What is a custom ERP system?",
        answer:
          "A custom ERP is a business management platform built around your company’s workflows, departments, and data needs rather than around a vendor’s generic process templates.",
      },
      {
        question: "Why choose ERP development instead of an off-the-shelf platform?",
        answer:
          "Custom ERP solutions can fit your exact operations, provide better process ownership, avoid recurring per-user licensing costs, and support long-term business growth without forcing workflow workarounds.",
      },
      {
        question: "Which departments can an ERP support?",
        answer:
          "Typically finance, inventory, procurement, operations, sales, production, HR, and reporting. The right modules depend on your company structure and business goals.",
      },
      {
        question: "Can ERP software be built in phases?",
        answer:
          "Yes. ERP projects can be rolled out in stages, starting with the highest-priority modules and expanding as the operational model matures.",
      },
      {
        question: "Do you support integrations with existing systems?",
        answer:
          "Yes. We can connect ERP modules with accounting tools, warehouse systems, legacy software, e-invoicing tools, and other business platforms depending on your technical setup.",
      },
      {
        question: "Can this be hosted privately or in the cloud?",
        answer:
          "Yes. We can plan the architecture around your hosting preference, including cloud, private deployment, or hybrid infrastructure based on your compliance and operational requirements.",
      },
    ],
  },
  "google-ads": {
    slug: "google-ads",
    title: "Google Ads",
    metadataTitle: "Google Ads Management Services in India | Bindzo 8",
    description:
      "Plan and manage Google Ads campaigns with thoughtful keyword research, audience and location settings, focused creative, and clear measurement.",
    eyebrow: "Google Ads campaign management",
    headline: "Put your offer in front of people already looking for it.",
    introTitle: "Build campaigns around intent, not guesswork.",
    intro:
      "Effective search advertising starts with a clear goal and a relevant landing experience. We help organise the campaign, research keyword themes, prepare ad messaging, and review performance using the data available in your account.",
    image: "/home_service_icons/google-ads.webp",
    imageAlt: "Google Ads logo representing paid search and display campaign services",
    heroPoints: [
      "Search campaign planning",
      "Keyword and location research",
      "Measurement and optimisation",
    ],
    capabilities: [
      {
        title: "Account and campaign structure",
        description:
          "Organize campaigns and ad groups around your services, markets, goals, and the way people search for them.",
        icon: "Layers3",
      },
      {
        title: "Keyword and audience research",
        description:
          "Explore relevant search themes and audience considerations, then refine targeting by location and campaign needs.",
        icon: "Search",
      },
      {
        title: "Ad messaging and assets",
        description:
          "Prepare clear ad copy and suitable assets that connect the search, the offer, and the destination page.",
        icon: "Megaphone",
      },
      {
        title: "Measurement and optimisation",
        description:
          "Review configured conversion tracking and available performance signals to guide agreed campaign adjustments.",
        icon: "TrendingUp",
      },
    ],
    process: [
      {
        title: "Set the campaign goal",
        description:
          "Clarify the offer, intended action, target locations, budget considerations, and how progress can be measured.",
        icon: "Target",
      },
      {
        title: "Research and plan",
        description:
          "Review keyword ideas, search intent, audiences, competition, and landing-page relevance before setup.",
        icon: "Search",
      },
      {
        title: "Build and check",
        description:
          "Prepare the campaign structure, messaging, targeting, budgets, and tracking for a careful pre-launch review.",
        icon: "CheckCircle2",
      },
      {
        title: "Monitor and refine",
        description:
          "Use account data and agreed goals to assess delivery, identify areas to test, and explain the next adjustments.",
        icon: "TrendingUp",
      },
    ],
    faqs: [
      {
        question: "What is included in Google Ads management?",
        answer:
          "Support can include campaign planning, keyword research, campaign setup, ad messaging, tracking checks, performance reviews, and agreed optimisations.",
      },
      {
        question: "Can you work with our existing Google Ads account?",
        answer:
          "Yes. We can review an existing account and discuss a suitable plan. Access and the campaign's current setup affect what can be changed.",
      },
      {
        question: "How do you choose keywords and locations?",
        answer:
          "We consider your offer, customer intent, keyword research, target markets, and campaign settings. Keyword availability and forecasts vary over time.",
      },
      {
        question: "Can you guarantee a specific number of leads or sales?",
        answer:
          "No. Results depend on factors such as the offer, competition, budget, landing page, tracking, and customer demand. We focus on transparent setup and evidence-led optimisation.",
      },
    ],
  },
  "quality-assurance": {
    slug: "quality-assurance",
    title: "Quality Assurance",
    metadataTitle: "Software Quality Assurance and Testing Services | Bindzo 8",
    description:
      "Find issues earlier and release with greater confidence through practical software testing, clear defect reports, and quality checks aligned with your delivery process.",
    eyebrow: "Software quality assurance",
    headline: "Catch the rough edges before your customers do.",
    introTitle: "Quality is a process, not a final checkbox.",
    intro:
      "We fit testing into the way your product is built. From reviewing requirements to checking critical user journeys, the work focuses on actionable findings your team can understand and address.",
    image: "/home_service_icons/quality-assurance.webp",
    imageAlt: "Illustration representing quality checks and software testing",
    heroPoints: [
      "Functional and regression testing",
      "Cross-device experience checks",
      "Clear, actionable defect reports",
    ],
    capabilities: [
      {
        title: "Test planning and review",
        description:
          "Review requirements, workflows, and risks to agree what needs testing and what a successful result looks like.",
        icon: "FileCheck2",
      },
      {
        title: "Functional and regression testing",
        description:
          "Check key features and existing user journeys after changes, using agreed test cases and realistic scenarios.",
        icon: "TestTube2",
      },
      {
        title: "Compatibility and usability checks",
        description:
          "Review important screen sizes, browsers, devices, and interaction details relevant to your audience.",
        icon: "Smartphone",
      },
      {
        title: "Defect reporting and retesting",
        description:
          "Record clear reproduction steps and expected behaviour, then verify fixes against the original issue.",
        icon: "ShieldCheck",
      },
    ],
    process: [
      {
        title: "Understand the release",
        description:
          "Review the change, product context, supported environments, key users, and any known quality risks.",
        icon: "Search",
      },
      {
        title: "Set the test approach",
        description:
          "Agree test coverage and priorities, prepare scenarios, and confirm test data and environment access.",
        icon: "FileCheck2",
      },
      {
        title: "Test and report",
        description:
          "Run the agreed checks, record defects with useful context, and share findings in priority order.",
        icon: "TestTube2",
      },
      {
        title: "Retest and summarise",
        description:
          "Verify fixes, note remaining risks or limitations, and provide a concise view of release readiness.",
        icon: "CheckCircle2",
      },
    ],
    faqs: [
      {
        question: "What does your quality assurance service cover?",
        answer:
          "Coverage can include test planning, functional and regression testing, compatibility checks, defect reporting, and retesting. The scope is agreed for each product.",
      },
      {
        question: "Can testing fit into an Agile development process?",
        answer:
          "Yes. Testing can be planned around iterations and releases, with feedback shared as work becomes available rather than waiting for a single final test phase.",
      },
      {
        question: "Do you provide automated testing?",
        answer:
          "Automation can be useful for repeatable checks. We first consider the product, test goals, and maintenance needs, then recommend an approach where it is appropriate.",
      },
      {
        question: "What do you need to begin testing?",
        answer:
          "A useful start includes the product or test environment, a description of the change, expected behaviour, supported devices or browsers, and any access or test data requirements.",
      },
    ],
  },
  production: {
    slug: "production",
    title: "Production Services",
    metadataTitle: "Production Services | Bindzo 8",
    description:
      "Production services for product photography, commercial video, model shoots, podcasts, studio content, and on-location filming.",
    eyebrow: "Photography, video and production",
    headline: "Production that brings your brand into focus.",
    introTitle: "One production partner. Multiple ways to tell your story.",
    intro:
      "Plan photography and video around your brief, audience, and intended channels. Production can include product and catalogue images, commercial video, model and lifestyle shoots, podcasts, studio content, and location filming.",
    image: "/home_service_icons/product-shooting.webp",
    imageAlt: "Visual production services for product, campaign, and brand content",
    heroPoints: [
      "Product photography and commercial video",
      "Model, podcast, and studio production",
      "On-location shoots and campaign content",
    ],
    capabilities: [
      {
        title: "Product shooting",
        description:
          "Create catalogue, detail, and styled product visuals for ecommerce listings, retail, and campaigns.",
        icon: "ShoppingBag",
      },
      {
        title: "Ad shooting",
        description:
          "Plan commercial photography or video shaped around your brand, audience, and campaign channels.",
        icon: "Megaphone",
      },
      {
        title: "Model and lifestyle shoots",
        description:
          "Create people-led fashion and lifestyle content with styling and direction aligned to the brief.",
        icon: "UsersRound",
      },
      {
        title: "Podcast and interview production",
        description:
          "Capture conversations and branded spoken content for podcasts, interviews, and business communications.",
        icon: "Camera",
      },
      {
        title: "Studio and on-location production",
        description:
          "Plan a controlled studio shoot or location-based production around your creative brief and schedule.",
        icon: "Layers3",
      },
    ],
    process: [
      {
        title: "Brief and goals",
        description:
          "Align on audience, story, channels, deliverables, and what the production needs to communicate.",
        icon: "FileCheck2",
      },
      {
        title: "Pre-production",
        description:
          "Plan concepts, scripts, shot lists, products, talent, styling, locations, and schedule as needed.",
        icon: "Layers3",
      },
      {
        title: "Production",
        description:
          "Capture the agreed photography and video with a focused plan for the people, products, and setting.",
        icon: "Camera",
      },
      {
        title: "Edit and deliver",
        description:
          "Review selections and prepare approved assets in the agreed formats for their intended channels.",
        icon: "CheckCircle2",
      },
    ],
    faqs: [
      {
        question: "What production services can I request?",
        answer:
          "Depending on your brief, production can include product photography, commercial video, model and lifestyle shoots, podcast or interview recording, studio shoots, and on-location filming.",
      },
      {
        question: "Can you create both photography and video?",
        answer:
          "Yes. A project can focus on photography, video, or a combination, with deliverables agreed around the intended channels and creative brief.",
      },
      {
        question: "Do you help with concepts, scripts, and shot lists?",
        answer:
          "We can discuss creative direction and pre-production needs such as concepts, scripts, shot lists, styling, talent, and locations during project planning.",
      },
      {
        question: "Can production content be made for ads and social media?",
        answer:
          "Yes. The intended platforms, aspect ratios, lengths, and deliverable formats can be included in the brief before production begins.",
      },
      {
        question: "Can you film at our location?",
        answer:
          "On-location filming can be discussed based on the project, location, access, schedule, and production requirements.",
      },
      {
        question: "How long does a production project take?",
        answer:
          "Timing depends on planning, product or talent availability, locations, shoot complexity, review rounds, and editing requirements. A schedule can be proposed once the brief is understood.",
      },
    ],
  },
  "search-engine-marketing": {
    slug: "search-engine-marketing",
    title: "Search Engine Marketing",
    metadataTitle: "Search Engine Marketing Services in India | Bindzo 8",
    description:
      "Reach relevant search audiences with paid search planning, keyword research, campaign structure, ad messaging, landing-page alignment, and ongoing review.",
    eyebrow: "Search engine marketing",
    headline: "Turn relevant searches into a clearer next step.",
    introTitle: "Connect search intent to a useful landing experience.",
    intro:
      "Search engine marketing combines paid search planning with relevant ads and landing pages. We help define keyword themes, organise campaigns, review targeting and budgets, and measure the outcomes your tracking is set up to capture.",
    image: "/home_service_icons/search-engine-marketing.webp",
    imageAlt: "Illustration representing search advertising and campaign analytics",
    heroPoints: [
      "Search intent and keyword planning",
      "Campaign and ad group structure",
      "Landing-page and measurement review",
    ],
    capabilities: [
      {
        title: "Search and keyword strategy",
        description:
          "Research keyword themes and location considerations that align with your offer, audience, and campaign objectives.",
        icon: "Search",
      },
      {
        title: "Campaign structure and targeting",
        description:
          "Organize campaign settings and ad groups to make targeting, budgets, and future reviews easier to understand.",
        icon: "Crosshair",
      },
      {
        title: "Ad copy and landing pages",
        description:
          "Connect the promise in each ad with a relevant landing page and a clear next action for the visitor.",
        icon: "MousePointerClick",
      },
      {
        title: "Performance reviews",
        description:
          "Use available search and conversion data to identify questions, test opportunities, and sensible next steps.",
        icon: "TrendingUp",
      },
    ],
    process: [
      {
        title: "Clarify the search goal",
        description:
          "Define the offer, intended audience, target locations, desired action, and available measurement.",
        icon: "Target",
      },
      {
        title: "Research search themes",
        description:
          "Explore relevant keywords, intent, location settings, and seasonal considerations for the campaign.",
        icon: "Search",
      },
      {
        title: "Build and align",
        description:
          "Organize campaigns and ads, align messages with landing pages, and check targeting and tracking before launch.",
        icon: "Layers3",
      },
      {
        title: "Review and refine",
        description:
          "Assess available performance signals, explain what they show, and agree which campaign changes to test next.",
        icon: "Activity",
      },
    ],
    faqs: [
      {
        question: "What is search engine marketing?",
        answer:
          "Search engine marketing commonly refers to paid advertising that reaches people through search results. It uses keyword and campaign settings to connect ads with relevant searches.",
      },
      {
        question: "How is SEM different from SEO?",
        answer:
          "SEM focuses on paid search placements, while SEO focuses on improving organic visibility. They can support different parts of a broader search strategy.",
      },
      {
        question: "Does SEM include Google Ads?",
        answer:
          "Google Ads is one platform used for paid search campaigns. The exact platforms and campaign types depend on your audience, goals, and account access.",
      },
      {
        question: "How do you measure a search campaign?",
        answer:
          "Measurement depends on the campaign objective and the tracking configured for your website or app. We review available data and call out gaps or limitations.",
      },
    ],
  },
} satisfies Record<string, PendingService>;

export function createServiceMetadata(service: PendingService): Metadata {
  const path = `/services/${service.slug}`;

  return {
    title: { absolute: service.metadataTitle },
    description: service.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: service.metadataTitle,
      description: service.description,
      url: path,
      siteName: "Bindzo 8",
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metadataTitle,
      description: service.description,
      images: [service.image],
    },
  };
}
