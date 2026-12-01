import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { differentiators } from '@/data/lab';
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
    return { title: 'Principle Not Found | NO FOUND®' };
  }
  return {
    title: `${item.title} — Why NO FOUND®`,
    description: item.headline,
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

  return (
    <Suspense fallback={<div className="min-h-screen bg-(--bg-primary)" />}>
      <PrincipleDetailView principle={item} otherPrinciples={otherPrinciples} />
    </Suspense>
  );
}
