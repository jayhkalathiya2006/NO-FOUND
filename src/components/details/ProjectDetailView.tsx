'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Layers } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ProjectPreviewCanvas } from '@/components/projects/ProjectPreviewCanvas';
import { BrandMark } from '@/components/ui/BrandMark';

interface ProjectDetailViewProps {
  project: ProjectItem;
  nextProject?: ProjectItem;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileParam = searchParams.get('file') || 'overview';

  const handleBackToFolder = (e: React.MouseEvent) => {
    if (window.history.length > 1) {
      e.preventDefault();
      router.back();
    }
  };

  const folderFiles = useMemo(
    () => [
      {
        id: 'overview',
        name: `${project.name} — UI & Overview`,
        meta: project.primaryCategory,
        kind: 'Product Overview',
        summary: project.subtitle,
        detail: project.overview,
        showPreview: true,
      },
      ...project.capabilities.map((cap, i) => ({
        id: `cap-${i + 1}`,
        name: cap,
        meta: project.techStack[i] ?? project.primaryCategory,
        kind: 'Shipped Module',
        summary: `Core capability inside ${project.name}`,
        detail: `${cap} was custom-engineered for ${project.name} using ${project.techStack.slice(0, 3).join(', ')}. ${project.architectureNotes}`,
        showPreview: false,
      })),
      {
        id: 'case-study',
        name: 'Case Study.pdf',
        meta: `${project.capabilities.length} modules`,
        kind: 'Architecture Dossier',
        summary: project.shortDescription,
        detail: `${project.overview} ${project.architectureNotes}`,
        showPreview: true,
      },
    ],
    [project]
  );

  const selectedFile = useMemo(() => {
    const match = folderFiles.find(
      (f) =>
        f.id === fileParam ||
        f.name.toLowerCase().includes(fileParam.toLowerCase())
    );
    return match ?? folderFiles[0];
  }, [folderFiles, fileParam]);

  return (
    <div className="min-h-screen bg-(--bg-primary) text-(--text-primary)">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-(--border-subtle) bg-(--bg-glass) backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={handleBackToFolder}
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.14em] text-(--text-secondary) hover:text-(--accent-primary) transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Folder</span>
          </Link>

          <Link href="/" aria-label="NO FOUND Home">
            <BrandMark variant="wordmark" />
          </Link>

          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white text-xs font-medium transition-colors"
          >
            <span>Start Similar Build</span>
            <span aria-hidden="true">↘</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-8">
        <article className="rounded-3xl border border-(--border-subtle) bg-(--bg-surface) p-8 sm:p-12 shadow-(--card-shadow) space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-(--border-subtle)">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-(--accent-primary)">
              {`[ PROJECT / ${project.name} ]`}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-(--bg-elevated) border border-(--border-subtle) text-(--text-secondary)">
              {`${selectedFile.kind} · ${selectedFile.meta}`}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-sans-display font-medium tracking-[-0.03em] text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.02] text-(--text-primary)">
              {selectedFile.name}
            </h1>
            <p className="font-serif-display italic text-xl sm:text-2xl text-(--accent-primary)">
              {selectedFile.summary}
            </p>
            <p className="text-base sm:text-lg text-(--text-secondary) leading-relaxed pt-2">
              {selectedFile.detail}
            </p>
          </div>

          {selectedFile.showPreview && (
            <div className="aspect-16/10 w-full rounded-2xl overflow-hidden border border-(--border-subtle)">
              <ProjectPreviewCanvas mode={project.visualMode} />
            </div>
          )}

          <div className="space-y-3 pt-4 border-t border-(--border-subtle)">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-(--text-muted) flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-(--accent-primary)" />
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-xs px-3.5 py-1.5 rounded-full border border-(--border-subtle) bg-(--bg-elevated) text-(--text-primary)"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-(--border-subtle) flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white text-sm font-medium transition-colors"
            >
              <span>Build Something Similar</span>
              <span aria-hidden="true">↘</span>
            </Link>
            <Link
              href="/"
              onClick={handleBackToFolder}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 border border-(--border-strong) bg-(--bg-surface) text-(--text-primary) hover:border-(--accent-primary) text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to {project.name} Folder</span>
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
