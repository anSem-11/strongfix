import type { MetadataRoute } from 'next'
import { SERVICES } from '@/content/services'
import { CASES } from '@/content/cases'

const BASE = 'https://strongfix.ru'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0 },
    { url: `${BASE}/services`, priority: 0.9 },
    { url: `${BASE}/brands`, priority: 0.8 },
    { url: `${BASE}/cases`, priority: 0.8 },
    { url: `${BASE}/about`, priority: 0.7 },
    { url: `${BASE}/contacts`, priority: 0.8 },
  ].map(({ url, priority }) => ({
    url,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority,
  }))

  const servicePages = SERVICES.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const casePages = CASES.map((c) => ({
    url: `${BASE}/cases/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...servicePages, ...casePages]
}
