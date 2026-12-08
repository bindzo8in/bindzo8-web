"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import {
  Clapperboard,
  Code2,
  Database,
  Globe2,
  Megaphone,
  MonitorPlay,
  Palette,
  PenTool,
  ShoppingBag,
  Smartphone,
  Target,
  UsersRound,
} from "lucide-react";

const sidebarCategories = [
  {
    text: "E-Commerce Development",
    icon: ShoppingBag,
    slug: "ecommerce-website-development-services",
    media: "/services_gif/ecommerce.gif",
    link: "/services/ecommerce-website-development-services"
  },
  {
    text: "Branding",
    icon: Palette,
    slug: "branding",
    media: "/services_gif/branding.gif",
    link: "/services/branding",
  },
  {
    text: "Website Development",
    icon: Globe2,
    slug: "website-development",
    media: "/services_gif/webdev.gif",
    link: "/services/website-development",
  },
  {
    text: "Design Solution",
    icon: PenTool,
    slug: "design-solutions",
    media: "/services_gif/graphics.gif",
    link: "/services/design-solutions",
  },
  {
    text: "Mobile App Development",
    icon: Smartphone,
    slug: "mobile-app-development",
    media: "/services_gif/mobile-app.gif",
    link: "/services/mobile-app",
  },
  {
    text: "Social Media Marketing",
    icon: UsersRound,
    slug: "social-media-marketing",
    media: "/services_gif/dm.gif",
    link: "/services/social-media-marketing",
  },
  {
    text: "Software Development",
    icon: Code2,
    slug: "software-development",
    media: "/services_gif/software.gif",
    link: "/services/software-development",
  },
  {
    text: "Google Ads",
    icon: Megaphone,
    slug: "google-ads",
    media: "/home_service_icons/google-ads.webp",
    link: "/services/google-ads",
  },
  {
    text: "ERP Development",
    icon: Database,
    slug: "erp-development",
    media: "/services_gif/erp.gif",
    link: "/services/erp-development",
  },
  // {
  //   text: "Quality Assurance",
  //   slug: "quality-assurance",
  //   media: "/services_gif/qa.gif",
  //   link: "/services/quality-assurance",
  // },
  {
    text: "DV 360",
    icon: MonitorPlay,
    slug: "dv-360",
    media: "/services_gif/dv360.gif",
    link: "/services/dv360-advertising-services",
  },
  {
    text: "CRM Development",
    icon: Target,
    slug: "crm-development",
    media: "/services_gif/crm.gif",
    link: "/services/crm-development",
  },
  {
    text: "Production Services",
    icon: Clapperboard,
    slug: "production",
    media: "/services_gif/cc.gif",
    link: "/services/production",
  },
  // {
  //   text: "Search Engine Marketing",
  //   slug: "search-engine-marketing",
  //   media: "/services_gif/sem.gif",
  //   link: "/services/search-engine-marketing",
  // },
];

export default function Sidebar() {
  const router = useRouter();
  const [hoveredItem, setHoveredItem] = useState<
    (typeof sidebarCategories)[number]
  >(sidebarCategories[0]);

  const previewItem = hoveredItem ?? sidebarCategories[0];

  return (
    <aside className="relative z-40 order-2 flex h-auto w-full flex-shrink-0 flex-col overflow-hidden bg-[#0a0a0a] shadow-xl lg:sticky lg:top-[var(--nav-height,95px)] lg:order-none lg:h-[calc(100vh-var(--nav-height,95px))] lg:w-[clamp(290px,30vw,425px)]">
      {/* Mobile */}
      <div className="block lg:hidden">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 sm:p-4">
          {sidebarCategories.map((cat) => {
            const Icon = cat.icon;

            return (
              <button
                key={cat.slug}
                onClick={() => router.push(cat.link)}
                type="button"
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151515] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#c42b47]/60 hover:bg-[#1f1f1f]"
              >
                <div className="relative h-[120px] w-full bg-white sm:h-[135px] md:h-[145px]">
                  <Image
                    src={cat.media}
                    alt={cat.text}
                    fill
                    sizes="(max-width: 640px) 120px, 145px"
                    unoptimized={cat.media.endsWith(".gif")}
                    className="object-contain p-2"
                  />
                </div>

                <div className="flex min-h-[56px] items-center justify-center gap-2 px-2 py-3">
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-white/65 transition group-hover:text-[#c42b47]"
                  />
                  <h3 className="text-center text-[12px] font-semibold leading-tight text-white transition group-hover:text-[#c42b47] sm:text-[13px]">
                    {cat.text}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden flex-1 flex-col lg:flex">
        <div
          className="grid grid-cols-2 gap-2 p-3"
          onMouseLeave={() => setHoveredItem(sidebarCategories[0])}
        >
          {sidebarCategories.map((cat, index) => (
            <button
              key={cat.slug}
              type="button"
              onMouseEnter={() => setHoveredItem(cat)}
              onClick={() => router.push(cat.link)}
              className={cn(
                "flex min-h-[54px] items-center justify-start gap-2 px-3 py-3 text-left text-[12px] font-medium transition-all duration-200",
                index % 2 === 0
                  ? "rounded-r-2xl"
                  : "rounded-l-2xl",
                hoveredItem?.slug === cat.slug
                  ? "bg-[#c42b47] text-white"
                  : "bg-[#1c1c1c] text-white/85 hover:bg-[#c42b47] hover:text-white"
              )}
            >
              <cat.icon
                aria-hidden="true"
                className="h-4 w-4 shrink-0 opacity-75"
              />
              <span className="min-w-0 break-words leading-snug">{cat.text}</span>
            </button>
          ))}
        </div>

        {/* Preview */}
        <div className="mt-auto px-4 pb-4">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-4 shadow-2xl">
            <div className="relative h-[180px] w-full">
              <Image
                key={previewItem.media}
                src={previewItem.media}
                alt={previewItem.text}
                fill
                sizes="390px"
                unoptimized={previewItem.media.endsWith(".gif")}
                className="rounded-xl bg-white object-contain"
              />
            </div>

            <div className="mt-3 text-center text-sm font-semibold uppercase tracking-wider text-white">
              {previewItem.text}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}