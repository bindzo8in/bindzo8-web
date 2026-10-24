import { permanentRedirect } from "next/navigation";

const serviceRoutes: Record<string, string> = {
  "ecommerce-solutions": "/services/ecommerce-website-development-services",
  branding: "/services/branding",
  "website-design-and-development": "/services/website-development",
  "google-ads": "/services/google-ads",
  "quality-assurance": "/services/quality-assurance",
  "mobile-app-development": "/services/mobile-app",
  "design-solution": "/services/graphic-design",
  "software-development": "/services/software-development",
  "erp-development": "/services/erp-development",
  "crm-development": "/services/crm-development",
  "digital-marketing": "/services/social-media-marketing",
  "product-shooting": "/services/production",
  production: "/services/production",
  "search-engine-marketing": "/services/search-engine-marketing",
  "dv-360": "/services/dv360-advertising-services",
};

export default async function LegacyServicePage({
  params,
}: PageProps<"/service/[slug]">) {
  const { slug } = await params;
  permanentRedirect(serviceRoutes[slug] ?? "/services");
}
