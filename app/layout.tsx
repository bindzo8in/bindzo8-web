import type { Metadata } from "next";
import { Geist, Geist_Mono, Kumbh_Sans, Raleway, Antonio, Inter } from "next/font/google";
import "./globals.css";
// import FixedQuoteButton from "@/components/contact-button";
import InactivityRedirect from "@/components/InactivityRedirect";
import LazyChatbot from "@/components/lazy-chatbot";

import JsonLd from "@/components/seo/JsonLd";
import { getOrganizationSchema, getLocalBusinessSchema, getWebSiteSchema } from "@/components/seo/Schemas";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const kumbhSans = Kumbh_Sans({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-kumbh',
  preload: false,
});

const raleway = Raleway({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-raleway',
  display: 'swap',
  preload: false,
})

const antonio = Antonio({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-antonio",
  display: "swap",
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bindzo8.com';
const COMPANY_NAME = process.env.NEXT_PUBLIC_COMPANY_NAME || 'Bindzo 8';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: COMPANY_NAME,
    template: `%s | ${COMPANY_NAME}`,
  },
  description: "At Bindzo 8, we provide comprehensive digital marketing solutions, including SEO, social media marketing, website development, and programmatic advertising, to help businesses thrive in the digital landscape.",
  keywords: ["Website Development", "Branding", "Digital Marketing", "Mobile App Development", "Enterprise Software", "Cloud Services", "Graphic Design", "QA/Testing"],
  authors: [{ name: COMPANY_NAME }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: COMPANY_NAME,
    title: COMPANY_NAME,
    description: "Empowering businesses through cutting-edge technology and digital excellence.",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: COMPANY_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: COMPANY_NAME,
    description: "Empowering businesses through cutting-edge technology and digital excellence.",
    creator: process.env.NEXT_PUBLIC_TWITTER_HANDLE,
    images: ["/nav_logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }
};

import { Toaster } from "@/components/ui/sonner";
import LazyQuoteModal from "@/components/lazy-quote-modal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${kumbhSans.variable} ${raleway.variable} ${antonio.variable} ${inter.variable} h-full antialiased `}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getLocalBusinessSchema()} />
        <JsonLd data={getWebSiteSchema()} />
      </head>
      <body className="flex min-h-full flex-col">
        <InactivityRedirect />
        {children}
        {/* <FixedQuoteButton /> */}
        <LazyQuoteModal />
        <LazyChatbot />
        <Toaster expand richColors position="top-right" />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script id="google-analytics-init" strategy="lazyOnload">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(process.env.NEXT_PUBLIC_GA_ID)});`}
            </Script>
            <Script
              id="google-analytics"
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(process.env.NEXT_PUBLIC_GA_ID)}`}
              strategy="lazyOnload"
            />
          </>
        )}
      </body>
    </html>
  );
}
