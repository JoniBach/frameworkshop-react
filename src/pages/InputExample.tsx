import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import TextInput from '../components/TextInput'
import './input-example.css'

type FormValues = {
  email: string
}

export default function InputExample() {
  const { control, handleSubmit, formState } = useForm<FormValues>({
    defaultValues: { email: '' },
    mode: 'onTouched',
  })

  const onSubmit = (data: FormValues) => {
    // for demo purposes we'll just log
    console.log('Submitted:', data)
    alert(`Submitted: ${data.email}`)
  }

  return (
    <div className="input-example">
      <h1>Email Input Example (react-hook-form)</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Controller
          name="email"
          control={control}
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address',
            },
          }}
          render={({ field }) => (
            <TextInput
              label="Email"
              value={field.value}
              onChange={field.onChange}
              placeholder="you@example.com"
            />
          )}
        />

        <div className="validation">
          {formState.errors.email && (
            <small className="error">{formState.errors.email.message}</small>
          )}
        </div>

        <button type="submit" disabled={!!formState.errors.email}>Submit</button>
      </form>
    </div>
  )
}
