import { connection } from 'next/server'
import { notFound } from 'next/navigation'
import { getAuth } from '@/lib/server/auth'
import LoginForm from './LoginForm'

export const metadata = { title: 'Admin login' }

export default async function LoginPage() {
  await connection() // read the settings per request, not at build time
  if (!getAuth()) notFound()

  return (
    <main className='container grid min-h-dvh place-items-center py-10'>
      <div className='w-full max-w-sm'>
        <h1 className='headline-2 mb-6'>Admin login</h1>
        <LoginForm />
      </div>
    </main>
  )
}
