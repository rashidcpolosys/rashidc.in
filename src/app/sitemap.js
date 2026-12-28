import { SITE_URL } from '@/data/site'
import { getCaseStudies } from '@/lib/server/content'

// Rebuilt only by a deploy or a change in the admin, so `lastModified` stays true.
export const dynamic = 'force-static'

export default async function sitemap() {
  const lastModified = new Date()
  const caseStudies = await getCaseStudies()

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...caseStudies.map(({ slug }) => ({
      url: `${SITE_URL}/projects/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ]
}
