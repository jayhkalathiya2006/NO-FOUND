import type { Metadata } from 'next';
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { siteConfig } from '@/lib/config';
import './globals.css';

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const serifFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_TITLE = 'NO FOUND® | AI Development, Software Engineering & Creative Technology';
const SITE_DESCRIPTION =
  'NO FOUND is an AI-first technology and creative studio building intelligent software, AI-powered applications, immersive digital experiences, and custom web and mobile solutions.';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: SITE_TITLE,
    template: '%s | NO FOUND®',
  },
  description: SITE_DESCRIPTION,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.brandName, url: siteConfig.siteUrl }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  keywords: [
    'NO FOUND',
    'NO FOUND AI Company',
    'AI Development Company',
    'Artificial Intelligence Solutions',
    'Custom Software Development',
    'Web Application Development',
    'Mobile App Development',
    'Creative Technology Studio',
    'UI/UX Design',
    'Interactive Web Experiences',
    'WebGL Development',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image'],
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
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: ['/icon.svg'],
  },
};

const themeInitScript = `(function(){try{localStorage.removeItem('no-found-theme-v1');localStorage.removeItem('no-found-theme-v2');localStorage.removeItem('no-found-theme-v3');}catch(e){}document.documentElement.setAttribute('data-theme','light');})();`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.brandName,
      alternateName: siteConfig.shortName,
      url: siteConfig.siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.siteUrl}/images/logo.jpg`,
      },
      description:
        'AI-first technology and creative innovation studio building intelligent software, AI-powered applications, WebGL experiences, and custom web and mobile solutions.',
      email: siteConfig.contactEmail,
      areaServed: [
        { '@type': 'Country', name: 'IN' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      sameAs: siteConfig.socials.map((s) => s.href),
      contactPoint: {
        '@type': 'ContactPoint',
        email: siteConfig.contactEmail,
        contactType: 'customer support',
        availableLanguage: ['en'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.brandName,
      description: SITE_DESCRIPTION,
      inLanguage: 'en-US',
      publisher: {
        '@id': `${siteConfig.siteUrl}/#organization`,
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteConfig.siteUrl}/#webpage`,
      url: siteConfig.siteUrl,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: 'en-US',
      isPartOf: {
        '@id': `${siteConfig.siteUrl}/#website`,
      },
      about: {
        '@id': `${siteConfig.siteUrl}/#organization`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${siteConfig.siteUrl}/#ceo`,
      name: 'Jay H Kalathiya',
      jobTitle: 'CEO',
      description: 'Leads studio vision, strategic partnerships, and global product direction at NO FOUND.',
      image: `${siteConfig.siteUrl}/images/team/jay-h-kalathiya-no-found-ceo.jpg`,
      url: `${siteConfig.siteUrl}/#team`,
      worksFor: {
        '@id': `${siteConfig.siteUrl}/#organization`,
      },
      sameAs: [
        'https://www.linkedin.com/in/jay-h-kalathiya-963280396?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      ],
    },
    {
      '@type': 'Person',
      '@id': `${siteConfig.siteUrl}/#cto`,
      name: 'Jaimish Diyora',
      jobTitle: 'CTO',
      description: 'Architects production AI systems, real-time WebGL engines, and scalable cloud infrastructure.',
      image: `${siteConfig.siteUrl}/images/team/jaimish-diyora-no-found-cto.jpg`,
      url: `${siteConfig.siteUrl}/#team`,
      worksFor: {
        '@id': `${siteConfig.siteUrl}/#organization`,
      },
      sameAs: [
        'https://www.linkedin.com/in/jaimish-diyora-6514b526b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${sansFont.variable} ${serifFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[#8B5CF6] selection:text-white">
        {children}
      </body>
    </html>
  );
}
