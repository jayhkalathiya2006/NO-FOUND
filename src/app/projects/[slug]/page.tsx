import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { siteConfig } from '@/lib/config';
import { ProjectDetailView } from '@/components/details/ProjectDetailView';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  const title = `${project.name} — ${project.subtitle}`;
  const canonical = `/projects/${slug}`;
  return {
    title,
    description: project.shortDescription,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${siteConfig.brandName}`,
      description: project.shortDescription,
      url: canonical,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.brandName}`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    notFound();
  }
  const project = projects[idx];
  const nextProject = projects[(idx + 1) % projects.length];

  const base = siteConfig.siteUrl.replace(/\/$/, '');
  const pageUrl = `${base}/projects/${slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${base}/#projects` },
          { '@type': 'ListItem', position: 3, name: project.name, item: pageUrl },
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
        <ProjectDetailView project={project} nextProject={nextProject} />
      </Suspense>
    </>
  );
}
