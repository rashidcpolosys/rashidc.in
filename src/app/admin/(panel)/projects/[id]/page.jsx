import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/server/admin'
import { getPictures, originalPictures } from '@/lib/server/content'
import ActionButton from '../../ActionButton'
import { deleteItem } from '../../content/actions'
import ItemHeader from '../../content/ItemHeader'
import { getItem } from '../../content/items'
import PictureCard from '../../pictures/PictureCard'
import ProjectForm from '../ProjectForm'

export const metadata = { title: 'Edit project' }

export default async function EditProjectPage({ params }) {
  await requireAdmin()
  const { id } = await params
  const [item, pictures] = await Promise.all([getItem('project', id), getPictures()])
  if (!item) notFound()

  const { slug, data } = item
  const original = originalPictures[slug]

  return (
    <main className='max-w-3xl'>
      <ItemHeader base='/admin/projects' listName='All projects' title={data.title} item={item} />

      <ul className='mb-10 max-w-sm'>
        <PictureCard
          slot={slug}
          label='Picture'
          picture={pictures[slug] ?? original}
          isUploaded={slug in pictures}
          hasOriginal={Boolean(original)}
        />
      </ul>

      <ProjectForm item={item} href={data.caseStudy ? `/projects/${slug}` : '/#work'} />

      <div className='mt-12'>
        <ActionButton
          action={deleteItem}
          fields={{ id }}
          label='Delete project'
          question={`Delete ${data.title}? You can't get it back. To take it off the site for now, use Hide instead.`}
        />
      </div>
    </main>
  )
}
