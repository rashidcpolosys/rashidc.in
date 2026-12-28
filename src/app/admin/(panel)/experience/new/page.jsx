import { requireAdmin } from '@/lib/server/admin'
import ItemHeader from '../../content/ItemHeader'
import JobForm from '../JobForm'

export const metadata = { title: 'New job' }

export default async function NewJobPage() {
  await requireAdmin()

  return (
    <main className='max-w-3xl'>
      <ItemHeader base='/admin/experience' listName='All experience' title='New job' />
      <p className='mb-8 text-sm text-zinc-500 dark:text-zinc-400'>
        It starts hidden, so you can check it before you show it on the site.
      </p>
      <JobForm />
    </main>
  )
}
