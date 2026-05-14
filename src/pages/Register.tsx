import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import TextInput from '../components/TextInput'
import './input-example.css'

type FormValues = {
  email: string
  password: string
  confirmPassword: string
}

type RegisteredUser = {
  id: string
  email: string
  createdAt: string
}

export default function Register() {
  const [registeredUser, setRegisteredUser] = useState<RegisteredUser | null>(null)
  const [error, setError] = useState<string | null>(null)

  const { control, handleSubmit, formState, reset, watch } = useForm<FormValues>({
    defaultValues: { email: '', password: '', confirmPassword: '' },
    mode: 'onTouched',
  })

  const password = watch('password')

  const onSubmit = async (data: FormValues) => {
    try {
      const res = await fetch('http://localhost:3000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, password: data.password }),
      })

      const result = await res.json().catch(() => ({ error: 'unknown' }))

      if (!res.ok) {
        throw new Error(result.error || `Server responded ${res.status}`)
      }

      setRegisteredUser(result.user)
      setError(null)
      reset({ email: data.email, password: '', confirmPassword: '' })
    } catch (err) {
      console.error('Error registering user', err)
      setError((err as Error).message)
      reset({ email: data.email, password: '', confirmPassword: '' })
    }
  }

  return (
    <div className="input-example">
      <h1>Register</h1>

      <p>
        Create a user by sending an email and password to the Deno backend. The backend hashes the password before storing it in Deno KV.
      </p>

      {error && <p className="error">Registration failed: {error}</p>}

      {registeredUser && (
        <div>
          <h2>Registered user</h2>
          <p><strong>Email:</strong> {registeredUser.email}</p>
          <p><small>Created at {new Date(registeredUser.createdAt).toLocaleTimeString()}</small></p>
        </div>
      )}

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
          {formState.errors.email && <small className="error">{formState.errors.email.message}</small>}
        </div>

        <Controller
          name="password"
          control={control}
          rules={{
            required: 'Password is required',
            minLength: {
              value: 9,
              message: 'Password must be at least 9 characters',
            },
          }}
          render={({ field }) => (
            <TextInput
              label="Password"
              type="password"
              value={field.value}
              onChange={field.onChange}
              placeholder="At least 9 characters"
              showClear={false}
            />
          )}
        />
        <div className="validation">
          {formState.errors.password && <small className="error">{formState.errors.password.message}</small>}
        </div>

        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: 'Please confirm your password',
            validate: (value) => value === password || 'Passwords must match',
          }}
          render={({ field }) => (
            <TextInput
              label="Confirm password"
              type="password"
              value={field.value}
              onChange={field.onChange}
              placeholder="Repeat password"
              showClear={false}
            />
          )}
        />
        <div className="validation">
          {formState.errors.confirmPassword && <small className="error">{formState.errors.confirmPassword.message}</small>}
        </div>

        <button type="submit" disabled={formState.isSubmitting}>Register</button>
      </form>
    </div>
  )
}
