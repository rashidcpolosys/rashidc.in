import * as z from 'zod'
import { REGIONS } from './regions'

const text = (max) =>
  z.string().trim().min(1, 'Fill this in.').max(max, `Use at most ${max} characters.`)

const optionalText = (max) =>
  z.string().trim().max(max, `Use at most ${max} characters.`).transform((value) => value || undefined)

/** The entries of a text box with one per line. Empty lines and repeats are dropped. */
const toLines = (value) => [...new Set(value.split('\n').map((line) => line.trim()).filter(Boolean))]

const lines = (maxLines, maxLength) =>
  z.string().transform(toLines).pipe(
    z
      .array(z.string().max(maxLength, `Use at most ${maxLength} characters per line.`))
      .min(1, 'Add at least one line.')
      .max(maxLines, `Use at most ${maxLines} lines.`)
  )

/** "Database models: 159" becomes a label and a value. */
const toStat = (line) => {
  const colon = line.indexOf(':')
  return { label: line.slice(0, colon).trim(), value: line.slice(colon + 1).trim() }
}

const statLines = z
  .string()
  .transform(toLines)
  .pipe(
    z
      .array(
        z
          .string()
          .regex(/^[^:]+:\s*\S/, 'Write each line like this: Database models: 159')
          .regex(/^[^:]{1,60}:\s*.{1,20}$/, 'Use at most 60 characters before the colon and 20 after it.')
      )
      .max(8, 'Use at most 8 lines.')
  )
  .transform((all) => all.map(toStat))
  .refine((stats) => new Set(stats.map(({ label }) => label)).size === stats.length, {
    error: 'Two lines have the same text before the colon.',
  })

const webAddress = z.url({
  protocol: /^https?$/,
  hostname: z.regexes.domain,
  error: 'Enter the full address, starting with https://',
})

const Card = z
  .object({
    title: text(80),
    region: z.enum(REGIONS),
    tags: lines(12, 40),
    projectLink: z.string().trim().pipe(z.union([z.literal(''), webAddress])),
    inProgress: z.literal('on').optional(),
    hasPage: z.literal('on').optional(),
  })
  .refine(({ projectLink, inProgress, hasPage }) => projectLink || inProgress || hasPage, {
    path: ['projectLink'],
    error: 'Add the link. It can only stay empty if the project is in progress or has its own page.',
  })
  .transform(({ title, region, tags, projectLink, inProgress }) => ({
    title,
    region,
    tags,
    projectLink: projectLink || undefined,
    inProgress: inProgress && true,
  }))

const CaseStudy = z.object({
  name: text(60),
  headline: text(110),
  summary: text(600),
  role: text(120),
  company: text(100),
  period: text(40),
  linkLabel: optionalText(40),
  stats: statLines,
  highlights: lines(20, 600),
  stack: lines(30, 40),
  seoTitle: optionalText(70),
  seoDescription: optionalText(200),
})

const Job = z.object({
  role: text(80),
  company: text(100),
  duration: text(40),
  location: text(80),
  highlights: lines(20, 600),
})

const Education = z.object({
  degree: text(100),
  school: text(100),
  duration: text(40),
  languages: text(150),
  certifications: lines(20, 200),
})

/** Part of a web address. 'profile' is taken: it is the slot of the profile photo. */
export const Slug = z
  .string()
  .trim()
  .min(1, 'Fill this in.')
  .max(60, 'Use at most 60 characters.')
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use small letters, numbers and single dashes.')
  .refine((slug) => slug !== 'profile', 'Choose another address.')

/** The content to save, or the first message for each wrong field. */
const read = (schema, formData) => {
  const result = schema.safeParse(Object.fromEntries(formData))
  if (result.success) return { data: result.data }

  const { fieldErrors } = z.flattenError(result.error)
  return {
    errors: Object.fromEntries(Object.entries(fieldErrors).map(([field, [first]]) => [field, first])),
  }
}

export const readJob = (formData) => read(Job, formData)
export const readEducation = (formData) => read(Education, formData)

export function readProject(formData) {
  const card = read(Card, formData)
  const page = formData.has('hasPage') ? read(CaseStudy, formData) : {}
  if (card.errors || page.errors) return { errors: { ...card.errors, ...page.errors } }
  return { data: { ...card.data, caseStudy: page.data } }
}
