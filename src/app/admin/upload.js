import { unstable_rethrow } from 'next/navigation'

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024 // Vercel refuses requests over 4.5 MB

/** Runs a server action from a form. A lost connection becomes a message instead of an error page. */
export const withErrorMessage = (action) => async (state, formData) => {
  try {
    return await action(state, formData)
  } catch (error) {
    unstable_rethrow(error) // a redirect to the login page is not a failure
    return { error: 'That did not work. Check your connection and try again.' }
  }
}
