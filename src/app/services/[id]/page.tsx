import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { serviceCategories } from '@/data/services';
import { siteConfig } from '@/lib/config';
import { ServiceDetailView } from '@/components/details/ServiceDetailView';

function findServiceById(id: string) {
  for (const category of serviceCategories) {
    const service = category.services.find((s) => s.id === id);
    if (service) {
      return {
        category,
        service,
        siblingServices: category.services.filter((s) => s.id !== id),
      };
    }
  }
  return null;
}

export function generateStaticParams() {
  return serviceCategories.flatMap((cat) =>
    cat.services.map((srv) => ({ id: srv.id }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const match = findServiceById(id);
  if (!match) {
    return { title: 'Service Not Found' };
  }
  const title = `${match.service.title} — ${match.category.name}`;
  const canonical = `/services/${id}`;
  const keywords = [
    match.service.title,
    `${match.service.title} Company`,
    match.category.name,
    'NO FOUND',
    'NO FOUND®',
  ];
  return {
    title,
    description: match.service.summary,
    keywords,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${siteConfig.brandName}`,
      description: match.service.summary,
      url: canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.brandName}`,
      description: match.service.summary,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = findServiceById(id);
  if (!match) {
    notFound();
  }

  const base = siteConfig.siteUrl.replace(/\/$/, '');
  const pageUrl = `${base}/services/${id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: match.service.title,
        serviceType: match.category.name,
        description: match.service.summary,
        url: pageUrl,
        areaServed: [
          { '@type': 'Country', name: 'IN' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
        provider: {
          '@id': `${base}/#organization`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: match.category.name, item: `${base}/#services` },
          { '@type': 'ListItem', position: 3, name: match.service.title, item: pageUrl },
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
        <ServiceDetailView
          category={match.category}
          service={match.service}
          siblingServices={match.siblingServices}
        />
      </Suspense>
    </>
  );
}
