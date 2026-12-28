'use client'

import { useState } from 'react'
import { createProject, publishProject } from '../content/actions'
import { Checkbox, ContentForm, Field, LinesField, LongField } from '../content/ContentForm'
import { REGIONS } from '../content/regions'
import { toSlug } from '../content/toSlug'

const ProjectForm = ({ item, href }) => {
  const project = item?.data ?? {}
  const page = project.caseStudy ?? {}
  const [title, setTitle] = useState('')
  const [address, setAddress] = useState(null)
  const [hasPage, setHasPage] = useState(Boolean(project.caseStudy))

  return (
    <ContentForm
      action={item ? publishProject : createProject}
      item={item}
      addLabel='Add project'
      href={href}
      question={(formData) =>
        project.caseStudy && !formData.has('hasPage') && 'Remove this project’s own page and its text?'
      }
    >
      <h2 className='title-1'>Card on the home page</h2>
      <Field
        name='title'
        label='Title'
        defaultValue={project.title}
        onChange={(event) => setTitle(event.target.value)}
      />
      {!item && (
        <Field
          name='slug'
          label='Address'
          hint='For its own page: www.rashidc.in/projects/address. You can’t change it later.'
          value={address ?? toSlug(title)}
          onChange={(event) => setAddress(event.target.value)}
          autoCapitalize='none'
          spellCheck={false}
        />
      )}
      <Field as='select' name='region' label='Region' defaultValue={project.region}>
        {REGIONS.map((region) => (
          <option key={region}>{region}</option>
        ))}
      </Field>
      <LinesField
        name='tags'
        label='Tags'
        hint='One per line. The card shows the first three.'
        lines={project.tags}
      />
      <Field
        name='projectLink'
        type='url'
        label='Link'
        hint='The live site or the code. It can stay empty if the project is in progress or has its own page.'
        placeholder='https://'
        defaultValue={project.projectLink}
      />
      <Checkbox name='inProgress' label='Show the “In progress” badge' defaultChecked={project.inProgress} />

      <Checkbox
        name='hasPage'
        label='This project has its own page (case study)'
        checked={hasPage}
        onChange={(event) => setHasPage(event.target.checked)}
      />
      {/* Only hidden, so switching the page off and on again keeps the text */}
      <div hidden={!hasPage} className='space-y-5'>
        <h2 className='title-1 pt-3'>Its own page</h2>
        <Field name='name' label='Name' hint='Short, above the headline.' defaultValue={page.name} />
        <Field name='headline' label='Headline' defaultValue={page.headline} />
        <LongField name='summary' label='Summary' defaultValue={page.summary} />
        <Field name='role' label='Your role' defaultValue={page.role} />
        <Field name='company' label='Company' defaultValue={page.company} />
        <Field name='period' label='Period' placeholder='Jan 2026 - Present' defaultValue={page.period} />
        <Field
          name='linkLabel'
          label='Text on the link button'
          hint='If empty: Visit website.'
          defaultValue={page.linkLabel}
        />
        <LinesField
          name='stats'
          label='Numbers'
          hint='One per line, with a colon between: Database models: 159'
          lines={page.stats?.map(({ label, value }) => `${label}: ${value}`)}
        />
        <LinesField
          name='highlights'
          label='What you did'
          hint='Start a new line for each point.'
          lines={page.highlights}
          isLong
        />
        <LinesField name='stack' label='Technologies' hint='One per line.' lines={page.stack} />
        <Field
          name='seoTitle'
          label='Title on Google'
          hint='If empty: the name and headline.'
          defaultValue={page.seoTitle}
        />
        <LongField
          name='seoDescription'
          label='Description on Google'
          hint='If empty: the summary.'
          defaultValue={page.seoDescription}
        />
      </div>
    </ContentForm>
  )
}

export default ProjectForm
