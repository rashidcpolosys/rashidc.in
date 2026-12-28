import Link from 'next/link'
import { requireAdmin } from '@/lib/server/admin'
import { getPictures, originalPictures } from '@/lib/server/content'
import ItemList from '../content/ItemList'
import { listItems } from '../content/items'
import StartPanel from '../content/StartPanel'

export const metadata = { title: 'Projects' }

export default async function ProjectsPage() {
  await requireAdmin()
  const [projects, pictures] = await Promise.all([listItems('project'), getPictures()])
  if (projects.length === 0) return <StartPanel title='Projects' />

  return (
    <main className='max-w-4xl'>
      <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
        <h1 className='headline-2'>Projects</h1>
        <Link href='/admin/projects/new' prefetch={false} className='btn btn-primary'>Add project</Link>
      </div>
      <ItemList
        base='/admin/projects'
        items={projects.map(({ id, slug, visible, data }) => ({
          id,
          visible,
          title: data.title,
          details: [data.region, data.caseStudy && 'Own page', data.inProgress && 'In progress']
            .filter(Boolean)
            .join(' · '),
          picture: pictures[slug] ?? originalPictures[slug],
        }))}
      />
    </main>
  )
}
