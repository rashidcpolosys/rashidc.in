'use client'

import { createJob, publishJob } from '../content/actions'
import { ContentForm, Field, LinesField } from '../content/ContentForm'

const JobForm = ({ item }) => {
  const job = item?.data ?? {}

  return (
    <ContentForm
      action={item ? publishJob : createJob}
      item={item}
      addLabel='Add job'
      href='/#experience'
    >
      <Field name='role' label='Job title' defaultValue={job.role} />
      <Field name='company' label='Company' defaultValue={job.company} />
      <Field name='duration' label='Period' placeholder='Jan 2026 - Present' defaultValue={job.duration} />
      <Field name='location' label='Location' defaultValue={job.location} />
      <LinesField
        name='highlights'
        label='What you did'
        hint='Start a new line for each point.'
        lines={job.highlights}
        isLong
      />
    </ContentForm>
  )
}

export default JobForm
