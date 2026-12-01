'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Cpu, Layers } from 'lucide-react';
import type { ServiceCategory, ServiceItem } from '@/data/services';
import { BrandMark } from '@/components/ui/BrandMark';

interface ServiceDetailViewProps {
  category: ServiceCategory;
  service: ServiceItem;
  siblingServices?: ServiceItem[];
}

export function ServiceDetailView({
  category,
  service,
}: ServiceDetailViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileParam = searchParams.get('file') || 'architecture';

  const handleBackToFolder = (e: React.MouseEvent) => {
    if (window.history.length > 1) {
      e.preventDefault();
      router.back();
    }
  };

  const folderFiles = useMemo(
    () => [
      {
        id: 'architecture',
        name: 'Architecture',
        meta: service.title,
        kind: 'System Blueprint',
        summary: service.summary,
        detail: `Core technology stack and runtime topology powering ${service.title}: ${service.architecture}. Engineered for deterministic reliability, clean separation of concerns, and low-latency execution.`,
        showStack: true,
      },
      ...service.deliverables.map((del, i) => ({
        id: `spec-${i + 1}`,
        name: del,
        meta: `Spec 0${i + 1}`,
        kind: 'Core Deliverable',
        summary: `Dedicated engineering specification for ${del} within ${service.title}.`,
        detail: `${del} is architected as a production-grade module inside our ${service.title} practice—complete with automated verification, clear interface contracts, and seamless integration into ${service.architecture.split('/')[0].trim()}.`,
        showStack: false,
      })),
    ],
    [service]
  );

  const selectedFile = useMemo(() => {
    const match = folderFiles.find(
      (f) =>
        f.id === fileParam ||
        f.name.toLowerCase() === fileParam.toLowerCase()
    );
    return match ?? folderFiles[0];
  }, [folderFiles, fileParam]);

  const stackLayers = service.architecture
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-(--bg-primary) text-(--text-primary)">
      {/* Top Editorial Navigation Bar */}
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
            <span>Inquire</span>
            <span aria-hidden="true">↘</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <article className="rounded-3xl border border-(--border-subtle) bg-(--bg-surface) p-8 sm:p-12 shadow-(--card-shadow) space-y-8">
          {/* Context Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-(--border-subtle)">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-(--accent-primary)">
              <Cpu className="w-4 h-4" />
              {`[ ${category.number} / ${service.title} ]`}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-(--bg-elevated) border border-(--border-subtle) text-(--text-secondary)">
              {`${selectedFile.kind} · ${selectedFile.meta}`}
            </span>
          </div>

          {/* Selected File Title & Detail ONLY */}
          <div className="space-y-5">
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

          {/* Architecture Stack (shown when Architecture file is selected) */}
          {selectedFile.showStack && (
            <div className="space-y-3 pt-4 border-t border-(--border-subtle)">
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-(--text-muted) flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-(--accent-primary)" />
                Architecture Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {stackLayers.map((layer) => (
                  <span
                    key={layer}
                    className="font-mono-tech text-xs px-3.5 py-1.5 rounded-full border border-(--border-subtle) bg-(--bg-elevated) text-(--text-primary)"
                  >
                    {layer}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-6 border-t border-(--border-subtle) flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 bg-(--pill-bg) text-(--pill-text) hover:bg-(--accent-primary) hover:text-white text-sm font-medium transition-colors"
            >
              <span>Inquire About {selectedFile.name}</span>
              <span aria-hidden="true">↘</span>
            </Link>
            <Link
              href="/"
              onClick={handleBackToFolder}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 border border-(--border-strong) bg-(--bg-surface) text-(--text-primary) hover:border-(--accent-primary) text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to {service.title} Folder</span>
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
