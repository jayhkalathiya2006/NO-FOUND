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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'NO FOUND® — AI Innovation, Digital Experiences & Creative Technology',
    template: '%s | NO FOUND®',
  },
  description:
    'NO FOUND is an AI-first technology and creative innovation studio building intelligent software, WebGL experiences, and enduring digital products.',
  keywords: [
    'NO FOUND',
    'AI Innovation Company',
    'AI Application Development',
    'Creative Technology Studio',
    'Interactive 3D Websites',
    'WebGL Experiences',
    'Custom Software Engineering',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: 'NO FOUND® — We Build What’s Next',
    description:
      'Transforming ambitious ideas into intelligent digital products through artificial intelligence, engineering and creative innovation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NO FOUND® — AI Innovation & Creative Technology',
    description:
      'AI-first technology company crafting intelligent software, WebGL worlds, and interactive digital products.',
  },
  robots: {
    index: true,
    follow: true,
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
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/icon.svg`,
      description:
        'AI-first innovation and creative technology company crafting intelligent software, WebGL experiences, and digital products.',
      email: siteConfig.contactEmail,
      sameAs: siteConfig.socials.map((s) => s.href),
      contactPoint: {
        '@type': 'ContactPoint',
        email: siteConfig.contactEmail,
        contactType: 'customer support',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.brandName,
      description: siteConfig.tagline,
      publisher: {
        '@id': `${siteConfig.siteUrl}/#organization`,
      },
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
