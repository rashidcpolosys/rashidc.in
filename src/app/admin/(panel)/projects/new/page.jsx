import { requireAdmin } from '@/lib/server/admin'
import ItemHeader from '../../content/ItemHeader'
import ProjectForm from '../ProjectForm'

export const metadata = { title: 'New project' }

export default async function NewProjectPage() {
  await requireAdmin()

  return (
    <main className='max-w-3xl'>
      <ItemHeader base='/admin/projects' listName='All projects' title='New project' />
      <p className='mb-8 text-sm text-zinc-500 dark:text-zinc-400'>
        It starts hidden. Next you add a picture, then show it on the site.
      </p>
      <ProjectForm />
    </main>
  )
}
