/**
 * Starting content for the Experience section, newest job first. Once it has
 * been copied into the admin, the site reads the database instead.
 */
export const jobs = [
  {
    role: 'Full Stack Engineer',
    company: 'AZC Electronics Trading LLC',
    duration: 'Jan 2026 - Present',
    location: 'Dubai, UAE · On-site',
    highlights: [
      'Sole engineer of NezeX One (nezexone.com), a unified, multi-tenant SaaS ERP live in production in the UAE and used daily by its client - 18 Django apps with per-tenant data isolation and multiple branches per business, on Django REST Framework, PostgreSQL and Next.js/TypeScript.',
      'Worked directly with the client throughout: on-site at their office and the owner\'s home, remotely from India, and now on-site in Dubai; gathered requirements, delivered releases, trained staff and supported daily operations.',
      'Implemented UAE VAT tax invoices with TRN, locked issued invoices corrected through credit notes, and custom payment terms with due-date calculation.',
      'Designed role-based access control with 29 granular permissions and 8 customisable default roles, enforced centrally on every API request.',
      'Wrote 1,400+ automated backend tests with a GitHub Actions CI pipeline, designed 159 database models on PostgreSQL, and built a deployment script that backs up the database, uploads Docker images and restarts services on AWS EC2 and S3.',
      'Built Al Fath for an Abu Dhabi accounting and tax firm - a bilingual (English/Arabic) public website plus a staff practice-management system: NestJS REST API on PostgreSQL/Prisma with per-module permissions, optimistic locking, a transactional field-level audit log, login rate limiting, least-privilege database roles and 250+ Vitest tests.',
      'Responsible for the company\'s production e-commerce website (azcstore.info) - Next.js, Node.js and MongoDB with Stripe and PayPal payments, Next.js SEO, Google Analytics, Sentry error monitoring and an OpenAI-powered customer engagement feature.',
      'Designed and built thenibx.com with React and Vite for NIBX L.L.C., AZC\'s US partner and a bulk electronics supplier in Miami, Florida.',
      'Building KeralaBooks, a multi-tenant sales and purchase ledger on a Supabase PostgreSQL backend for a Kerala bakery business with two separately run shops, designed for tablet and mobile use.',
    ],
  },
  {
    role: 'Back End Developer (Contract)',
    company: 'Polosys Technologies LLP',
    duration: 'Jun 2026 - Aug 2026',
    location: 'KINFRA, Malappuram, India · Remote',
    highlights: [
      'Built and maintained REST APIs across Sales Invoice, Sales Order, Delivery Challan, Estimates, Purchase, Inventory, and Customer modules in an organisation-scoped multi-tenant SaaS ERP serving the GCC and Saudi Arabia market.',
      'Improved the performance of a core transaction service layer by moving to bulk database operations, on AWS Lambda and RDS.',
      'Diagnosed and fixed interconnected bugs through root-cause analysis, including inventory reversal and document-conversion edge cases in the Delivery Challan module.',
      'Added multi-unit quantity conversion (carton to piece) across Delivery Challan, Sales Order, and Sales Invoice, letting items be sold in one unit while inventory tracks in another without breaking downstream documents.',
      'Resolved production crashes in Sales By Item and Sales By Customer reports caused by soft-deleted records, replacing unsafe .get() calls with .filter().first() fallbacks.',
      'Corrected Statement, Receipt Voucher, and Payment PDF templates from US Letter to A4 to meet GCC document standards.',
      'Authored the platform\'s technical documentation site in Docusaurus - 13 business modules, API reference, backend architecture, and a frontend developer onboarding guide.',
      'Documented the findings of a codebase audit, including hardcoded secrets and weak key configurations, before they became incidents.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Doctosmart Enterprises, Govt. Cyber Park',
    duration: 'Jul 2024 - Dec 2025',
    location: 'Calicut, India · On-site',
    highlights: [
      'Delivered a clinical (IVF) management system by designing the relational database schema and REST APIs in Django/DRF and PostgreSQL, covering patient records, appointments, and medical history.',
      'Built a MERN-stack e-commerce platform end to end - authentication, product and order flows, admin tooling, and a responsive React front end.',
      'Mentored 2 junior developers through code reviews.',
    ],
  },
  {
    role: 'MERN Stack Developer',
    company: 'Learnbuds',
    duration: 'Jan 2024 - Jul 2024',
    location: 'Ernakulam, India · Hybrid',
    highlights: [
      'Built the authentication module for a matrimony platform (MERN stack) - sign-up, login, and JWT/session-based token generation - by designing the token and session-handling layer.',
      'Added self-service password-reset flows so users could recover account access without manual intervention.',
    ],
  },
  {
    role: 'MERN Stack Developer (Internship)',
    company: 'Brototype',
    duration: 'Oct 2022 - Dec 2023',
    location: 'Malappuram, India · On-site',
    highlights: [
      'Completed an intensive MERN program focused on production-ready full-stack development.',
      'Built multiple projects including e-commerce, social, and booking systems using React, Node.js, and MongoDB.',
    ],
  },
]

export const education = {
  degree: 'BSc Computer Science',
  school: 'University of Calicut, Kerala',
  duration: '2018 - 2022',
  languages: 'English, Malayalam, Hindi (basic)',
  certifications: [
    'One Million Prompters - Prompt Engineering (Dubai Future Foundation, Nov 2026)',
    'Write Your First C# Code (Microsoft, Aug 2026)',
    'EF SET English Certificate - 54/100, B2 Upper Intermediate (Apr 2026)',
    'AI & Data Science (DDU-GKY, 2022)',
    'NSS volunteer - 240 hours of community service and State Leadership Camp (2018 - 2020)',
  ],
}
