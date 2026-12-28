import { requireAdmin } from '@/lib/server/admin'
import { getPictures } from '@/lib/server/content'
import PictureCard from './PictureCard'
import { getSlots } from './slots'

export const metadata = { title: 'Pictures' }

export default async function PicturesPage() {
  await requireAdmin()
  const [slots, pictures] = await Promise.all([getSlots(), getPictures()])

  return (
    <main>
      <h1 className='headline-2 mb-2'>Pictures</h1>
      <p className='mb-6 max-w-[60ch] text-sm text-zinc-500 dark:text-zinc-400'>
        JPG, PNG or WebP. The profile photo looks best with a transparent background, and project
        pictures in a wide shape such as 1600 &times; 900.
      </p>

      <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {slots.map(({ slot, label, original, square }) => (
          <PictureCard
            key={slot}
            slot={slot}
            label={label}
            picture={pictures[slot] ?? original}
            isUploaded={slot in pictures}
            hasOriginal={Boolean(original)}
            square={square}
          />
        ))}
      </ul>
    </main>
  )
}
