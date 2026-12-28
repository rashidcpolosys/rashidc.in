'use client'

import { publishEducation } from '../content/actions'
import { ContentForm, Field, LinesField } from '../content/ContentForm'

const EducationForm = ({ item }) => {
  const { degree, school, duration, languages, certifications } = item.data

  return (
    <ContentForm action={publishEducation} item={item} href='/#experience'>
      <Field name='degree' label='Degree' defaultValue={degree} />
      <Field name='school' label='School' defaultValue={school} />
      <Field name='duration' label='Period' defaultValue={duration} />
      <Field name='languages' label='Languages' defaultValue={languages} />
      <LinesField
        name='certifications'
        label='Certifications'
        hint='Start a new line for each one.'
        lines={certifications}
        isLong
      />
    </ContentForm>
  )
}

export default EducationForm
