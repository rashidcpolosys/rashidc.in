import 'server-only'
import { cache } from 'react'
import { education, jobs } from '@/data/experience'
import { projects } from '@/data/projects'
import { getSql } from './db'

/** Everything published in the admin, in order. One query serves a whole page. */
const getPublished = cache(async () => {
  if (!process.env.DATABASE_URL) return []
  return getSql()`
    SELECT collection, slug, visible, published FROM content_items
    WHERE published IS NOT NULL ORDER BY position, id`
})

/** What visitors see of one collection. Until it is in the database, that is the content in the code. */
async function getCollection(name, startingContent) {
  const items = (await getPublished()).filter(({ collection }) => collection === name)
  if (items.length === 0) return startingContent
  return items
    .filter(({ visible }) => visible)
    .map(({ slug, published }) => ({ slug, ...published }))
}

/**
 * Pictures uploaded in the admin, by slot: 'profile' or a project's slug. Each
 * has the shape of an imported image, so next/image takes either one.
 */
export async function getPictures() {
  const items = (await getPublished()).filter(({ collection }) => collection === 'picture')
  return Object.fromEntries(items.map(({ slug, published }) => [slug, published]))
}

/** The pictures that ship with the code, by project slug. */
export const originalPictures = Object.fromEntries(projects.map(({ slug, imgSrc }) => [slug, imgSrc]))

/** `picture` is missing only for a project added in the admin without one. */
export async function getProjects() {
  const pictures = await getPictures()
  const items = await getCollection('project', projects)
  return items.map((project) => ({
    ...project,
    picture: pictures[project.slug] ?? originalPictures[project.slug],
  }))
}

/** The projects that have their own page. */
export const getCaseStudies = async () => (await getProjects()).filter(({ caseStudy }) => caseStudy)

export const getCaseStudy = async (slug) =>
  (await getCaseStudies()).find((project) => project.slug === slug)

export const getJobs = () => getCollection('job', jobs)

export const getEducation = async () => (await getCollection('education', [education]))[0]
