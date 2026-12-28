# Rashid C Portfolio

Personal portfolio built with Next.js (App Router), React and Tailwind CSS, deployed on Vercel.

## Development

```
npm install
npm run dev     # local development
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Where to change things

- Projects, work experience, education, resume and pictures: `/admin` on the live site, no deploy needed
- Contact details and social links: `src/data/contact.js`
- Site title, description and structured data: `src/data/site.js`

The site starts with the content in the code: `src/data/projects.js`, `src/data/experience.js`, `src/images` and `src/files`. After **Copy my content here** has been pressed in the admin, projects and experience come from the database, so editing those two files no longer changes the site. An uploaded picture or resume replaces the one in the code in the same way.

The contact form needs `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` set (a free key from web3forms.com).

## Admin backend

`/admin` uses Neon for the database, login and files. Publishing on the live site updates its pages at once. Publishing from a local copy saves to the same database, but the live site only picks it up on its daily refresh or the next deploy.

Setup, once:

1. Create a Neon project in a region that has Object Storage, and turn on login: Better Auth page > Enable Auth.
2. Create a **private** storage bucket, then a credential under Settings > Credentials with `storage:read` and `storage:write`. Use the same branch for both.
3. Copy the admin lines from `.env.example` into a new file, `.env.local`, and fill them in there. Never put real values in `.env.example`: git tracks it.
4. `npm run db:migrate` creates the tables. Run it again whenever `db/migrations` gets a new file.
5. `npm run admin:create` creates the one admin account.
6. Turn off new sign-ups: `npx neon login`, then `npx neon neon-auth config email-password update --disable-sign-up`. With several Neon projects or organisations, add `--project-id` (Neon Console > Settings).
7. For the live site, add the same values in Vercel and add the site's address as a trusted domain in Neon Auth.

## SEO Workflow

For Search Console, Bing verification, indexing and monthly SEO tasks, see [SEO_PLAYBOOK.md](SEO_PLAYBOOK.md).
