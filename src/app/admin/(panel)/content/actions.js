'use server'

import { randomUUID } from 'node:crypto'
import { redirect } from 'next/navigation'
import * as z from 'zod'
import { education, jobs } from '@/data/experience'
import { projects } from '@/data/projects'
import { getAdmin, requireAdmin } from '@/lib/server/admin'
import { getSql } from '@/lib/server/db'
import { failed, refreshSite } from '@/lib/server/publish'
import { readEducation, readJob, readProject, Slug } from './readForm'
import { toSlug } from './toSlug'

const LOGIN_EXPIRED = { loginExpired: true }
const GONE = { error: 'This item no longer exists. Reload the page.' }

const Id = z.string().regex(/^\d{1,18}$/)

/** Saves an existing item and makes it live. */
async function publish(collection, { data, errors }, formData) {
  if (errors) return { errors }

  const id = Id.safeParse(formData.get('id'))
  if (!id.success) return GONE

  try {
    const json = JSON.stringify(data)
    // `version` stops an old tab from overwriting a newer change.
    const [saved] = await getSql()`
      WITH item AS (
        UPDATE content_items SET
          draft = ${json}::jsonb,
          published = ${json}::jsonb,
          published_at = now(),
          updated_at = now()
        WHERE id = ${id.data} AND collection = ${collection}
          AND updated_at::text = ${String(formData.get('version'))}
        RETURNING id, published, updated_at::text AS version
      ), history AS (
        INSERT INTO content_revisions (item_id, data) SELECT id, published FROM item
      )
      SELECT version FROM item`
    if (!saved) {
      return {
        error: 'This was changed in another tab or on another device. Copy what you typed, then reload this page.',
      }
    }
    refreshSite()
    return { ok: true, version: saved.version }
  } catch (error) {
    return failed(`publishing a ${collection}`, error)
  }
}

/** Adds an item at the top of its list, hidden. Returns its id, or null if the slug is taken. */
async function create(collection, slug, data) {
  const json = JSON.stringify(data)
  const [item] = await getSql()`
    WITH item AS (
      INSERT INTO content_items (collection, slug, position, visible, draft, published, published_at)
      SELECT ${collection}, ${slug}, coalesce(min(position), 1) - 1, false, ${json}::jsonb, ${json}::jsonb, now()
      FROM content_items WHERE collection = ${collection}
      ON CONFLICT (collection, slug) DO NOTHING
      RETURNING id, published
    ), history AS (
      INSERT INTO content_revisions (item_id, data) SELECT id, published FROM item
    )
    SELECT id FROM item`
  return item?.id ?? null
}

export async function publishProject(_state, formData) {
  if (!(await getAdmin())) return LOGIN_EXPIRED
  return publish('project', readProject(formData), formData)
}

export async function publishJob(_state, formData) {
  if (!(await getAdmin())) return LOGIN_EXPIRED
  return publish('job', readJob(formData), formData)
}

export async function publishEducation(_state, formData) {
  if (!(await getAdmin())) return LOGIN_EXPIRED
  return publish('education', readEducation(formData), formData)
}

export async function createProject(_state, formData) {
  if (!(await getAdmin())) return LOGIN_EXPIRED

  const { data, errors } = readProject(formData)
  const slug = Slug.safeParse(formData.get('slug'))
  if (errors || !slug.success) {
    return { errors: { ...errors, ...(!slug.success && { slug: slug.error.issues[0].message }) } }
  }

  let id
  try {
    id = await create('project', slug.data, data)
  } catch (error) {
    return failed('adding a project', error)
  }
  if (!id) return { errors: { slug: 'Another project already has this address.' } }
  redirect(`/admin/projects/${id}`)
}

export async function createJob(_state, formData) {
  if (!(await getAdmin())) return LOGIN_EXPIRED

  const { data, errors } = readJob(formData)
  if (errors) return { errors }

  let id
  try {
    id = await create('job', `${toSlug(data.company)}-${randomUUID().slice(0, 8)}`, data)
  } catch (error) {
    return failed('adding a job', error)
  }
  redirect(`/admin/experience/${id}`)
}

/** Copies the content in the code into the database, once. Items already there are left alone. */
export async function copyStartingContent() {
  await requireAdmin()

  const items = [
    ...projects.map(({ slug, imgSrc: _picture, ...data }, index) => ({
      collection: 'project',
      slug,
      position: index + 1,
      data,
    })),
    ...jobs.map((data, index) => ({
      collection: 'job',
      slug: toSlug(`${data.company} ${data.role}`),
      position: index + 1,
      data,
    })),
    { collection: 'education', slug: 'main', position: 1, data: education },
  ]

  try {
    await getSql()`
      WITH item AS (
        INSERT INTO content_items (collection, slug, position, draft, published, published_at)
        SELECT collection, slug, position, data, data, now()
        FROM jsonb_to_recordset(${JSON.stringify(items)}::jsonb)
          AS source (collection text, slug text, position integer, data jsonb)
        ON CONFLICT (collection, slug) DO NOTHING
        RETURNING id, published
      )
      INSERT INTO content_revisions (item_id, data) SELECT id, published FROM item`
  } catch (error) {
    return failed('copying the starting content', error)
  }

  refreshSite()
  return { ok: true }
}

const Move = z.object({ id: Id, position: z.coerce.number().int().min(1).max(1000) })

/** Puts a project or job at a place in its list; the others make room. */
export async function moveItem(_state, formData) {
  await requireAdmin()
  const move = Move.safeParse(Object.fromEntries(formData))
  if (!move.success) return GONE
  const { id, position } = move.data

  try {
    await getSql()`
      WITH moved AS (
        SELECT id, collection FROM content_items WHERE id = ${id} AND collection IN ('project', 'job')
      ), others AS (
        SELECT item.id, row_number() OVER (ORDER BY item.position, item.id) AS place
        FROM content_items item JOIN moved ON item.collection = moved.collection AND item.id <> moved.id
      ), places AS (
        SELECT id, CASE WHEN place >= ${position} THEN place + 1 ELSE place END AS place FROM others
        UNION ALL
        SELECT id, ${position} FROM moved
      )
      UPDATE content_items item SET position = places.place FROM places WHERE item.id = places.id`
  } catch (error) {
    return failed('moving an item', error)
  }

  refreshSite()
  return { ok: true }
}

const Visibility = z.object({ id: Id, visible: z.enum(['true', 'false']) })

export async function setVisible(_state, formData) {
  await requireAdmin()
  const change = Visibility.safeParse(Object.fromEntries(formData))
  if (!change.success) return GONE
  const { id, visible } = change.data

  try {
    await getSql()`
      UPDATE content_items SET visible = ${visible}::boolean
      WHERE id = ${id} AND collection IN ('project', 'job')`
  } catch (error) {
    return failed('showing or hiding an item', error)
  }

  refreshSite()
  return { ok: true }
}

/** Deletes a project (with its picture entry) or a job. The last one stays: an empty list would bring back the content in the code. */
export async function deleteItem(_state, formData) {
  await requireAdmin()
  const id = Id.safeParse(formData.get('id'))
  if (!id.success) return GONE

  let deleted
  try {
    ;[deleted] = await getSql()`
      WITH gone AS (
        DELETE FROM content_items item
        WHERE id = ${id.data} AND collection IN ('project', 'job')
          AND EXISTS (
            SELECT 1 FROM content_items other
            WHERE other.collection = item.collection AND other.id <> item.id
          )
        RETURNING collection, slug
      ), picture AS (
        DELETE FROM content_items item USING gone
        WHERE gone.collection = 'project' AND item.collection = 'picture' AND item.slug = gone.slug
      )
      SELECT collection FROM gone`
  } catch (error) {
    return failed('deleting an item', error)
  }
  if (!deleted) return { error: 'The last one can’t be deleted. Hide it instead.' }

  refreshSite()
  redirect(deleted.collection === 'project' ? '/admin/projects' : '/admin/experience')
}
