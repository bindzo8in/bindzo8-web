const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bindzo8.com';
const COMPANY_NAME = process.env.NEXT_PUBLIC_COMPANY_NAME || 'Bindzo 8';
const PHONE = process.env.NEXT_PUBLIC_PHONE || '';
const EMAIL = process.env.NEXT_PUBLIC_EMAIL_1;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#local-business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const absoluteUrl = (url: string) =>
  /^https?:\/\//i.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? url : `/${url}`}`;

export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: COMPANY_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/nav_logo.png`,
  ...(PHONE || EMAIL ? { contactPoint: {
    '@type': 'ContactPoint',
    ...(PHONE ? { telephone: PHONE } : {}),
    contactType: 'customer service',
    ...(EMAIL ? { email: EMAIL } : {}),
  } } : {}),
  sameAs: [
    process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || '',
    process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '',
    process.env.NEXT_PUBLIC_SOCIAL_BEHANCE || '',
  ].filter(Boolean),
});

export const getLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': LOCAL_BUSINESS_ID,
  name: COMPANY_NAME,
  image: `${SITE_URL}/nav_logo.png`,
  url: SITE_URL,
  ...(PHONE ? { telephone: PHONE } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '#197 & 198, 2nd Street, Gandhipuram',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641012',
    addressCountry: 'IN',
  },
});

export const getServiceSchema = (
  name: string,
  description: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  provider: {
    '@type': 'Organization',
    name: COMPANY_NAME,
  },
  areaServed: 'Worldwide',
});

export const getFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const getWebSiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: COMPANY_NAME,
  url: SITE_URL,
});

export const getBreadcrumbSchema = (items: { name: string; item: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((breadcrumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: breadcrumb.name,
    item: `${SITE_URL}${breadcrumb.item}`,
  })),
});

export const getProductSchema = (
  name: string,
  description: string,
  image?: string,
  price?: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name,
  description,
  image: image ? `${SITE_URL}${image}` : `${SITE_URL}/nav_logo.png`,
  brand: {
    '@type': 'Brand',
    name: COMPANY_NAME,
  },
  ...(price && {
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price,
      availability: 'https://schema.org/InStock',
    },
  }),
});

export const getArticleSchema = (
  title: string,
  description: string,
  image?: string,
  publishedAt?: string,
  authorName?: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  image: image ? absoluteUrl(image) : `${SITE_URL}/og-image.jpeg`,
  ...(publishedAt ? { datePublished: publishedAt } : {}),
  author: {
    '@type': 'Person',
    name: authorName || COMPANY_NAME,
  },
  publisher: {
    '@type': 'Organization',
    name: COMPANY_NAME,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/nav_logo.png`,
    },
  },
});
