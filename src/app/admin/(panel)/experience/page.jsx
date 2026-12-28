import Link from 'next/link'
import { requireAdmin } from '@/lib/server/admin'
import ItemList from '../content/ItemList'
import { listItems } from '../content/items'
import StartPanel from '../content/StartPanel'
import EducationForm from './EducationForm'

export const metadata = { title: 'Experience' }

export default async function ExperiencePage() {
  await requireAdmin()
  const [jobs, [education]] = await Promise.all([listItems('job'), listItems('education')])
  if (jobs.length === 0) return <StartPanel title='Experience' />

  return (
    <main className='max-w-4xl'>
      <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
        <h1 className='headline-2'>Experience</h1>
        <Link href='/admin/experience/new' prefetch={false} className='btn btn-primary'>Add job</Link>
      </div>
      <ItemList
        base='/admin/experience'
        items={jobs.map(({ id, visible, data }) => ({
          id,
          visible,
          title: data.role,
          details: `${data.company} · ${data.duration}`,
        }))}
      />

      <section className='mt-12 max-w-3xl'>
        <h2 className='title-1 mb-5'>Education, languages and certifications</h2>
        <EducationForm item={education} />
      </section>
    </main>
  )
}
