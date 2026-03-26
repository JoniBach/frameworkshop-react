import { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import TextInput from '../components/TextInput'
import './input-example.css'

type FormValues = {
  email: string
}

type SavedEmail = {
  id: string
  timestamp: string
  input: {
    email: string
  }
}

export default function InputExample() {
  const [savedEmail, setSavedEmail] = useState<SavedEmail | null>(null)
  const [error, setError] = useState<string | null>(null)

  const fetchEmails = async () => {
    try {
      const res = await fetch('http://localhost:3000/input-example')
      if (!res.ok) {
        throw new Error(`GET failed ${res.status}`)
      }
      const response = await res.json() as { status: string; data: SavedEmail | null }
      if (response.status === 'ok') {
        setSavedEmail(response.data)
      } else {
        setSavedEmail(null)
      }
      setError(null)
    } catch (err) {
      console.error('Unable to fetch saved email', err)
      setError(String(err))
    }
  }

  useEffect(() => {
    fetchEmails()
  }, [])

  const { control, handleSubmit, formState, setValue } = useForm<FormValues>({
    defaultValues: { email: '' },
    mode: 'onTouched',
  })

  useEffect(() => {
    if (savedEmail?.input.email) {
      setValue('email', savedEmail.input.email)
    }
  }, [savedEmail, setValue])

  const onSubmit = async (data: FormValues) => {
    console.log('Submitting to Deno KV backend:', data)

    try {
      const res = await fetch('http://localhost:3000/input-example', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'unknown' }))
        throw new Error(`Server responded ${res.status}: ${JSON.stringify(err)}`)
      }

      const result = await res.json()
      console.log('Deno API result:', result)
      alert(`Saved to Deno KV: ${JSON.stringify(result.saved)}`)
      await fetchEmails()
    } catch (error) {
      console.error('Error saving email to Deno KV', error)
      alert(`Failed to save email to backend: ${error}`)
    }
  }

  return (
    <div className="input-example">
      <h1>Email Input Example (react-hook-form)</h1>

      <div>
        {error ? (
          <p className="error">Failed to load: {error}</p>
        ) : !savedEmail ? (
          <p>No saved email yet.</p>
        ) : (
          <div>
            <p><strong>Saved email:</strong> {savedEmail.input.email}</p>
            <p><small>Saved at {new Date(savedEmail.timestamp).toLocaleTimeString()}</small></p>
          </div>
        )}
      </div>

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
