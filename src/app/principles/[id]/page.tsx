import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { differentiators } from '@/data/lab';
import { siteConfig } from '@/lib/config';
import { PrincipleDetailView } from '@/components/details/PrincipleDetailView';

export function generateStaticParams() {
  return differentiators.map((d) => ({ id: d.index }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = differentiators.find((d) => d.index === id);
  if (!item) {
    return { title: 'Principle Not Found' };
  }
  const title = `${item.title} — Engineering Principle`;
  const canonical = `/principles/${id}`;
  return {
    title,
    description: item.headline,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${siteConfig.brandName}`,
      description: item.headline,
      url: canonical,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.brandName}`,
      description: item.headline,
    },
  };
}

export default async function PrincipleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = differentiators.find((d) => d.index === id);
  if (!item) {
    notFound();
  }
  const otherPrinciples = differentiators.filter((d) => d.index !== id);

  const base = siteConfig.siteUrl.replace(/\/$/, '');
  const pageUrl = `${base}/principles/${id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Engineering Principles', item: `${base}/#about` },
          { '@type': 'ListItem', position: 3, name: item.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <PrincipleDetailView principle={item} otherPrinciples={otherPrinciples} />
      </Suspense>
    </>
  );
}
