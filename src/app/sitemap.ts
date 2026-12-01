import { MetadataRoute } from 'next'
import { buildings } from '@/lib/buildings'

const BASE = 'https://lasvegasstriphighrises.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const static_pages = [
    '',
    '/about',
    '/contact',
    '/blog',
    '/buildings',
    '/sell-your-las-vegas-strip-high-rise-condo',
    '/buying-a-las-vegas-strip-high-rise-condo',
    // /privacy-policy is intentionally noindex, so it stays out of the sitemap.
  ].map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1.0 : 0.8,
  }))
  const building_pages = buildings.map((b) => ({
    url: `${BASE}/buildings/${b.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))
  return [...static_pages, ...building_pages]
}
