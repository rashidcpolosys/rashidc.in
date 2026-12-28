import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/server/admin'
import ActionButton from '../../ActionButton'
import { deleteItem } from '../../content/actions'
import ItemHeader from '../../content/ItemHeader'
import { getItem } from '../../content/items'
import JobForm from '../JobForm'

export const metadata = { title: 'Edit job' }

export default async function EditJobPage({ params }) {
  await requireAdmin()
  const { id } = await params
  const item = await getItem('job', id)
  if (!item) notFound()

  return (
    <main className='max-w-3xl'>
      <ItemHeader base='/admin/experience' listName='All experience' title={item.data.role} item={item} />
      <JobForm item={item} />

      <div className='mt-12'>
        <ActionButton
          action={deleteItem}
          fields={{ id }}
          label='Delete job'
          question={`Delete ${item.data.role} at ${item.data.company}? You can't get it back. To take it off the site for now, use Hide instead.`}
        />
      </div>
    </main>
  )
}
