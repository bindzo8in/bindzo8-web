import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bindzo8.com';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/services/ecommerce-website-development-services',
    '/services/dv360-advertising-services',
    '/services/software-development',
    '/services/erp-development',
    '/services/crm-development',
    '/services/google-ads',
    '/services/quality-assurance',
    '/services/production',
    '/services/search-engine-marketing',
    '/services/social-media-marketing',
    '/services/design-solutions',
    '/services/graphic-design',
    '/services/branding',
    '/services/mobile-app',
    '/services/seo',
    '/services/video-editing',
    '/services/website-development',
    '/contact',
    '/career',
    '/terms-of-services',
    '/privacy-policy',
    '/products',
    '/blog',
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, updatedAt: true }
    });
    blogRoutes = posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt || new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  } catch (error) {
    console.error('Failed to fetch blog items for sitemap', error);
  }

  return [...staticRoutes, ...blogRoutes];
}
