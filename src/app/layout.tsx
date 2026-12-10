import type { Metadata, Viewport } from 'next';
import {
  Inter,
  Manrope,
  Noto_Sans_Devanagari,
  Noto_Sans_Gurmukhi,
} from 'next/font/google';
import { getSiteUrl } from '@/config/env';
import { SITE_CONFIG } from '@/config/site';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hindi',
  display: 'swap',
  preload: false,
});

const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ['gurmukhi'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-punjabi',
  display: 'swap',
  preload: false,
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B4F24',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    'J.J. Singh',
    'Ward No. 35 Chandigarh',
    'Sector 48 Chandigarh',
    'Sector 49 Chandigarh',
    'Sector 50 Chandigarh',
    'Sector 63 Chandigarh',
    'Indian National Congress Chandigarh',
    'Chandigarh Ward 35 Public Engagement',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  category: 'Civic & Public Engagement',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: SITE_CONFIG.assets.favicon },
      { url: SITE_CONFIG.assets.icon192, sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: SITE_CONFIG.assets.icon192, sizes: '192x192', type: 'image/png' }],
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: '/',
    siteName: SITE_CONFIG.title,
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['hi_IN', 'pa_IN'],
    images: [
      {
        url: SITE_CONFIG.assets.ogImage,
        width: 1200,
        height: 675,
        alt: 'Ward No. 35, Chandigarh — J.J. Singh',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.assets.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

function buildStructuredData(origin: string): string {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        inLanguage: ['en-IN', 'hi-IN', 'pa-IN'],
      },
      {
        '@type': 'Person',
        '@id': `${origin}/#person`,
        name: SITE_CONFIG.name,
        url: `${origin}/`,
        description: `${SITE_CONFIG.ward} (${SITE_CONFIG.sectorsLabel}) — ${SITE_CONFIG.party}`,
        affiliation: {
          '@type': 'Organization',
          name: SITE_CONFIG.party,
        },
        homeLocation: {
          '@type': 'AdministrativeArea',
          name: `${SITE_CONFIG.ward} (${SITE_CONFIG.sectorsLabel})`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: SITE_CONFIG.city,
            addressCountry: SITE_CONFIG.country,
          },
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.contact.phoneDisplay,
          contactType: 'constituent inquiries',
          areaServed: ['Sector 48', 'Sector 49', 'Sector 50', 'Sector 63'],
          availableLanguage: ['English', 'Hindi', 'Punjabi'],
        },
        telephone: SITE_CONFIG.contact.phoneDisplay,
        sameAs: [SITE_CONFIG.contact.instagramUrl],
      },
    ],
  };

  // Escape "<" to prevent premature script tag termination
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredDataJson = buildStructuredData(siteUrl);

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${notoDevanagari.variable} ${notoGurmukhi.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#161A1D] antialiased selection:bg-[#0F8A3B] selection:text-white"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
        {children}
      </body>
    </html>
  );
}
