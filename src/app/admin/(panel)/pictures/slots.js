import 'server-only'
import { projects } from '@/data/projects'
import profile from '@/images/profile.png'
import { originalPictures } from '@/lib/server/content'
import { listItems } from '../content/items'

/** Every picture the admin can replace: the profile photo and one per project, hidden ones included. */
export async function getSlots() {
  const items = await listItems('project')
  const all = items.length > 0 ? items.map(({ slug, data }) => ({ slug, title: data.title })) : projects

  return [
    { slot: 'profile', label: 'Profile photo', original: profile, square: true },
    ...all.map(({ slug, title }) => ({ slot: slug, label: title, original: originalPictures[slug] })),
  ]
}
