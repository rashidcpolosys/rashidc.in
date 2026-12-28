import { useEffect } from 'react'

const QUESTION = 'Leave this page? What you typed is not saved yet.'

/** While `active`, asks before a link, the Back button or closing the tab loses what was typed. */
export function useLeaveWarning(active) {
  useEffect(() => {
    if (!active) return
    const listeners = new AbortController()
    const { signal } = listeners
    const ask = (event) => {
      if (!window.confirm(QUESTION)) event.preventDefault()
    }

    const onClick = (event) => {
      const link = event.target.closest('a[href]')
      const opensNewTab = link?.target === '_blank' || event.ctrlKey || event.metaKey || event.shiftKey
      if (link && !opensNewTab) ask(event)
    }
    document.addEventListener('click', onClick, { capture: true, signal })

    window.addEventListener('beforeunload', (event) => event.preventDefault(), { signal })

    // Browsers without the Navigation API leave on Back without asking.
    const onBack = (event) => {
      if (event.navigationType === 'traverse' && event.destination.sameDocument && event.cancelable) ask(event)
    }
    window.navigation?.addEventListener('navigate', onBack, { signal })

    return () => listeners.abort()
  }, [active])
}
