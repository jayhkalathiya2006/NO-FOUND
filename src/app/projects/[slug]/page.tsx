import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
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
    return { title: 'Project Not Found | NO FOUND®' };
  }
  return {
    title: `${project.name} — ${project.subtitle} | NO FOUND®`,
    description: project.shortDescription,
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

  return (
    <Suspense fallback={<div className="min-h-screen bg-(--bg-primary)" />}>
      <ProjectDetailView project={project} nextProject={nextProject} />
    </Suspense>
  );
}
