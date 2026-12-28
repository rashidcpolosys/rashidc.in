// Creates the one admin account. Usage: npm run admin:create
// Run it once, then turn off sign-ups in Neon (see README).
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

const { NEON_AUTH_BASE_URL: baseUrl, ADMIN_EMAIL: email } = process.env
if (!baseUrl || !email) {
  console.error('NEON_AUTH_BASE_URL and ADMIN_EMAIL are needed in .env.local first.')
  process.exit(1)
}
if (!process.stdin.isTTY) {
  console.error('Run this in a terminal, so you can type the password.')
  process.exit(1)
}

// Swallows the echo, so the password never appears on screen.
const silent = new Writable({ write: (_chunk, _encoding, done) => done() })
const input = createInterface({ input: process.stdin, output: silent, terminal: true })
const ask = async (label) => {
  process.stdout.write(label)
  const answer = await input.question('')
  process.stdout.write('\n')
  return answer
}

const password = await ask(`Password for ${email} (hidden, 12+ characters): `)
const repeated = await ask('Same password again: ')
input.close()

if (password.length < 12 || password !== repeated) {
  console.error('The passwords must match and be at least 12 characters long.')
  process.exit(1)
}

const response = await fetch(`${baseUrl.replace(/\/$/, '')}/sign-up/email`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:3000' },
  body: JSON.stringify({ email, password, name: 'Admin' }),
})

if (response.ok) {
  console.log('Admin created. Now turn off sign-ups in Neon.')
} else {
  const body = await response.json().catch(() => null)
  console.error(`Could not create the admin (${response.status}): ${body?.message ?? 'unknown error'}`)
  process.exitCode = 1
}
