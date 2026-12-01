import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for NO FOUND® digital experiences and inquiry submissions.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy | NO FOUND®',
    description: 'Privacy policy for NO FOUND® digital experiences and inquiry submissions.',
    url: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#08080B] text-white px-6 sm:px-12 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C4B5FD] hover:text-white transition-colors"
        >
          ← Back to {siteConfig.brandName}
        </Link>

        <header className="space-y-2 border-b border-white/10 pb-8">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8B5CF6]">
            LEGAL DOCUMENT
          </span>
          <h1 className="font-serif-display italic text-4xl sm:text-6xl">
            Privacy Policy
          </h1>
        </header>

        <section className="space-y-5 text-sm sm:text-base text-white/80 leading-relaxed">
          <p>
            NO FOUND® respects visitor privacy across our digital platforms. When you submit an
            inquiry through our contact experience, we collect only the details you provide—such
            as your full name, email address, company name, selected service, estimated budget,
            and project overview—to review and respond to your inquiry.
          </p>
          <p>
            The NO FOUND® digital experience operates exclusively in a calibrated dark luxury aesthetic.
            Ambient audio stays disabled unless explicitly activated.
          </p>
          <p>
            We do not sell, rent, or broker inquiry data to third-party advertisers. For any
            privacy or data removal inquiries, email{' '}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-[#C4B5FD] underline underline-offset-4"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
