import dynamicLoader from "next/dynamic";
import HomeHeroSection from "@/components/home/hero-section";
import { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";

const ClientsSection = dynamicLoader(() => import("@/components/home/clients-section"), { ssr: true });
const FAQSection = dynamicLoader(() => import("@/components/home/faq-section"), { ssr: true });
const PartnersSection = dynamicLoader(() => import("@/components/home/partner-section"), { ssr: true });
const ServiceSection = dynamicLoader(() => import("@/components/home/service-section"), { ssr: true });
const TeamSection = dynamicLoader(() => import("@/components/home/team-section"), { ssr: true });
const TestimonialSection = dynamicLoader(() => import("@/components/home/testimonial-section"), { ssr: true });
const FeaturedWork = dynamicLoader(() => import("@/components/featured-work/FeaturedWork"), { ssr: true });

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Bindzo 8 | Digital Marketing & Tech Agency",
  description:
    "Bindzo 8 provides cutting-edge digital marketing, SEO, and web development services to accelerate your business growth.",
  keywords: [
    "Digital Marketing Agency",
    "Tech Agency",
    "SEO Services",
    "Web Development",
    "Mobile App Development",
    "Bindzo 8",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bindzo 8 | Digital Marketing & Tech Agency",
    description:
      "Bindzo 8 provides cutting-edge digital marketing, SEO, and web development services to accelerate your business growth.",
    url: "/",
    siteName: "Bindzo 8",
    type: "website",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Bindzo 8",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bindzo 8 | Digital Marketing & Tech Agency",
    description:
      "Bindzo 8 provides cutting-edge digital marketing, SEO, and web development services to accelerate your business growth.",
  },
};

const getTeamMembers = unstable_cache(async () => {
  return prisma.teamMember.findMany({
    select: {
      id: true,
      name: true,
      position: true,
      mediaUrl: true,
    },
    orderBy: {
      dateOfJoining: "asc",
    },
  });
}, ["homepage-team-members"], { revalidate: 300 });

const getTestimonials = unstable_cache(async () => {
  return prisma.testimonial.findMany({
    take: 5,
    select: {
      id: true,
      content: true,
      author: true,
      position: true,
    },
    orderBy: {
      createdAt: "asc",
    },
  });
}, ["homepage-testimonials"], { revalidate: 300 });

const getFeaturedWorks = unstable_cache(async () => {
  return prisma.project.findMany({
    take: 12,
    where: {
      isFeatured: true,
    },
    select: {
      id: true,
      title: true,
      projectUrl: true,
      featuredMediaUrl: true,

      service: {
        select: {
          name: true,
        },
      },

      media: {
        orderBy: {
          sortOrder: "asc",
        },

        select: {
          type: true,
          url: true,
          sortOrder: true,
        },
      },
    },
    orderBy: {
      sortOrder: "desc",
    },
  });
}, ["homepage-featured-works"], { revalidate: 300 });

async function HomeFeaturedWorkSection() {
  const features = await getFeaturedWorks();
  return <FeaturedWork items={features} />;
}

async function HomeTestimonialSection() {
  const testimonials = await getTestimonials();
  return <TestimonialSection testimonials={testimonials} />;
}

async function HomeTeamSection() {
  const teams = await getTeamMembers();
  return <TeamSection teams={teams} />;
}

const Page = () => {
  return (
      <main className="home-page">
        <HomeHeroSection />
        <ServiceSection />
        {/* <PortfolioSection /> */}
        <Suspense fallback={null}>
          <HomeFeaturedWorkSection />
        </Suspense>
        <ClientsSection />
        <Suspense fallback={null}>
          <HomeTestimonialSection />
        </Suspense>
        <PartnersSection />
        {/* <CTASection /> */}
        <Suspense fallback={null}>
          <HomeTeamSection />
        </Suspense>
        <FAQSection />
      </main>
  );
};

export default Page;
