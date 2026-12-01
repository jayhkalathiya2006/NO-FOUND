import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { serviceCategories } from '@/data/services';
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
    return { title: 'Service Not Found | NO FOUND®' };
  }
  return {
    title: `${match.service.title} — ${match.category.name} | NO FOUND®`,
    description: match.service.summary,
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

  return (
    <Suspense fallback={<div className="min-h-screen bg-(--bg-primary)" />}>
      <ServiceDetailView
        category={match.category}
        service={match.service}
        siblingServices={match.siblingServices}
      />
    </Suspense>
  );
}
