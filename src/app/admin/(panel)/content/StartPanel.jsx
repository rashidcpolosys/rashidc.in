import ActionButton from '../ActionButton'
import { copyStartingContent } from './actions'

/** Shown until the projects and the experience are in the database. */
const StartPanel = ({ title }) => (
  <main className='max-w-xl'>
    <h1 className='headline-2 mb-3'>{title}</h1>
    <p className='mb-5 text-sm text-zinc-500 dark:text-zinc-400'>
      Your projects and work experience still come from the site&apos;s code. Copy them here once,
      and you can change them from this page. Visitors see no difference.
    </p>
    <ActionButton action={copyStartingContent} label='Copy my content here' />
  </main>
)

export default StartPanel
