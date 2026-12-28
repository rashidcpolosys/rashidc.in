import Image from 'next/image'
import Link from 'next/link'
import ActionButton from '../ActionButton'
import { setVisible } from './actions'
import PositionSelect from './PositionSelect'

/** Every item in the order of the site. Each `item` is { id, visible, title, details, picture? }. */
const ItemList = ({ base, items }) => (
  <>
    <p className='mb-4 text-sm text-zinc-500 dark:text-zinc-400'>
      In the order of the site. To move one, choose another number.
    </p>
    <ul className='space-y-2'>
      {items.map(({ id, visible, title, details, picture }, index) => (
        <li
          key={id}
          className='flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl p-3 ring-1 ring-inset ring-zinc-900/10 dark:ring-zinc-50/10'
        >
          {picture && (
            <Image
              src={picture}
              alt=''
              sizes='80px'
              className={`h-12 w-20 shrink-0 rounded-lg object-cover ${visible ? '' : 'opacity-50'}`}
            />
          )}
          <div className='min-w-0 flex-1 basis-40 text-sm'>
            <p className='break-words'>{title}</p>
            <p className='text-zinc-500 dark:text-zinc-400'>
              {!visible && <span className='text-amber-700 dark:text-amber-300'>Hidden &middot; </span>}
              {details}
            </p>
          </div>
          <div className='flex flex-wrap gap-2'>
            <PositionSelect id={id} position={index + 1} count={items.length} label={title} />
            <ActionButton
              action={setVisible}
              fields={{ id, visible: !visible }}
              label={visible ? 'Hide' : 'Show'}
              about={title}
            />
            <Link href={`${base}/${id}`} prefetch={false} className='btn btn-outline'>
              Edit<span className='sr-only'> {title}</span>
            </Link>
          </div>
        </li>
      ))}
    </ul>
  </>
)

export default ItemList
