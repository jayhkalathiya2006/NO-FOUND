import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions governing use of the NO FOUND® website.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms & Conditions | NO FOUND®',
    description: 'Terms and conditions governing use of the NO FOUND® website.',
    url: '/terms',
  },
};

export default function TermsPage() {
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
            Terms &amp; Conditions
          </h1>
        </header>

        <section className="space-y-5 text-sm sm:text-base text-white/80 leading-relaxed">
          <p>
            All original branding, interactive software compositions, WebGL shaders, wordmarks,
            and copy presented on this website remain the intellectual property of NO FOUND®
            unless explicitly indicated otherwise.
          </p>
          <p>
            Submitting a project brief through our contact API serves as an introductory request
            and does not establish a formal contract until both parties execute a written
            statement of work or master services agreement.
          </p>
          <p>
            For questions regarding licensing, partnerships, or terms of service, contact{' '}
            <a
              href={`mailto:${siteConfig.projectsEmail}`}
              className="text-[#C4B5FD] underline underline-offset-4"
            >
              {siteConfig.projectsEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
