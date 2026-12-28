import { notFound } from 'next/navigation'

import CaseStudy from '@/components/CaseStudy'
import { getCaseStudies, getCaseStudy } from '@/lib/server/content'

/**
 * Opening a project from the home page shows it as a pop-up instead of
 * leaving the page. A refresh or a shared link loads the full page.
 */

// Built once and served as a ready page. The admin refreshes it when something
// changes; once a day it also refreshes by itself.
export const dynamic = 'force-static'
export const revalidate = 86400

export async function generateStaticParams() {
  return (await getCaseStudies()).map(({ slug }) => ({ slug }))
}

export default async function ProjectModalPage({ params }) {
  const { slug } = await params
  const project = await getCaseStudy(slug)
  if (!project) notFound()

  return <CaseStudy project={project} inModal />
}
