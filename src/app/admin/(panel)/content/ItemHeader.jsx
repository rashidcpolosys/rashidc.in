import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import ActionButton from '../ActionButton'
import { setVisible } from './actions'

/** The top of an edit page: back to the list, the title, and whether visitors see the item. */
const ItemHeader = ({ base, listName, title, item }) => (
  <>
    <Link
      href={base}
      prefetch={false}
      className='mb-3 inline-flex min-h-11 items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
    >
      <ArrowLeft size={18} aria-hidden='true' />
      {listName}
    </Link>
    <h1 className='headline-2 mb-4 break-words'>{title}</h1>
    {item && (
      <div className='mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm'>
        <ActionButton
          action={setVisible}
          fields={{ id: item.id, visible: !item.visible }}
          label={item.visible ? 'Hide from site' : 'Show on site'}
        />
        <p className={item.visible ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'}>
          {item.visible ? 'Visitors see this.' : 'Hidden. Only you see this.'}
        </p>
      </div>
    )}
  </>
)

export default ItemHeader
