import nextVitals from 'eslint-config-next/core-web-vitals'

const config = [
  ...nextVitals,
  { ignores: ['.next/**', 'out/**', 'dist/**', 'next-env.d.ts', 'mobile/**'] },
]

export default config
