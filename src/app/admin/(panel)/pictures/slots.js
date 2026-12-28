import { projects } from '@/data/projects'
import profile from '@/images/profile.png'

/** Every picture the admin can replace: the profile photo and one per project. */
export const slots = [
  { slot: 'profile', label: 'Profile photo', original: profile, square: true },
  ...projects.map(({ slug, title, imgSrc }) => ({ slot: slug, label: title, original: imgSrc })),
]
