import { notFound } from 'next/navigation'

import CaseStudy from '@/components/CaseStudy'
import { caseStudies, getCaseStudy } from '@/data/projects'

/**
 * Opening a project from the home page shows it as a pop-up instead of
 * leaving the page. A refresh or a shared link loads the full page.
 */
export const dynamicParams = false

// Built once and served as a ready page. The admin refreshes it when a picture
// changes; once a day it also refreshes by itself.
export const dynamic = 'force-static'
export const revalidate = 86400

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

export default async function ProjectModalPage({ params }) {
  const { slug } = await params
  const project = getCaseStudy(slug)
  if (!project) notFound()

  return <CaseStudy project={project} inModal />
}
