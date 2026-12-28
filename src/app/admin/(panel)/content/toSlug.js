/** "Rashid's Blog - CMS" becomes "rashids-blog-cms". */
export const toSlug = (text) =>
  text
    .normalize('NFKD') // splits é into e and its accent
    .toLowerCase()
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 60)
    .replace(/^-+|-+$/g, '')
