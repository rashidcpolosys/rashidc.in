import { unstable_rethrow } from 'next/navigation'

/** Runs a server action from a form. A lost connection becomes a message instead of an error page. */
export const withErrorMessage = (action) => async (state, formData) => {
  try {
    return await action(state, formData)
  } catch (error) {
    unstable_rethrow(error) // a redirect is not a failure
    return { error: 'That did not work. Check your connection and try again.' }
  }
}
