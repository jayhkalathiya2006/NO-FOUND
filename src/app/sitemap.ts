import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';
import { serviceCategories } from '@/data/services';
import { projects } from '@/data/projects';
import { differentiators } from '@/data/lab';

const LAST_MODIFIED = new Date('2026-12-01T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, '');

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${base}/images/team/jay-h-kalathiya-no-found-ceo.jpg`,
        `${base}/images/team/jaimish-diyora-no-found-cto.jpg`,
        `${base}/images/logo.jpg`,
      ],
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = serviceCategories.flatMap((cat) =>
    cat.services.map((srv) => ({
      url: `${base}/services/${srv.id}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }))
  );

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const principleRoutes: MetadataRoute.Sitemap = differentiators.map((item) => ({
    url: `${base}/principles/${item.index}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const legalRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/privacy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  return [
    ...coreRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...principleRoutes,
    ...legalRoutes,
  ];
}
