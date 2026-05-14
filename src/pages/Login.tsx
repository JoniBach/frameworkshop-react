import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import TextInput from '../components/TextInput'
import './input-example.css'

type FormValues = {
  email: string
  password: string
}

type LoggedInUser = {
  id: string
  email: string
  createdAt: string
}

export default function Login() {
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [deleteMessage, setDeleteMessage] = useState<string | null>(null)

  const { control, handleSubmit, formState, reset } = useForm<FormValues>({
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  })

  const onSubmit = async (data: FormValues) => {
    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email, password: data.password }),
      })

      const result = await res.json().catch(() => ({ error: 'unknown' }))

      if (!res.ok) {
        throw new Error(result.error || `Server responded ${res.status}`)
      }

      setLoggedInUser(result.user)
      setError(null)
      setDeleteMessage(null)
      reset({ email: data.email, password: '' })
    } catch (err) {
      console.error('Error logging in user', err)
      setLoggedInUser(null)
      setError((err as Error).message)
      setDeleteMessage(null)
      reset({ email: data.email, password: '' })
    }
  }

  const onDeleteUser = async () => {
    if (!loggedInUser) return

    try {
      const res = await fetch('http://localhost:3000/auth/user', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loggedInUser.email }),
      })

      const result = await res.json().catch(() => ({ error: 'unknown' }))

      if (!res.ok) {
        throw new Error(result.error || `Server responded ${res.status}`)
      }

      setDeleteMessage(`Deleted ${loggedInUser.email}`)
      setLoggedInUser(null)
      setError(null)
      reset({ email: '', password: '' })
    } catch (err) {
      console.error('Error deleting user', err)
      setError((err as Error).message)
      setDeleteMessage(null)
    }
  }

  return (
    <div className="input-example">
      <h1>Login</h1>

      <p>
        Log in with an email and password. The backend loads the stored password hash from Deno KV and verifies the password server-side.
      </p>

      {error && <p className="error">Login failed: {error}</p>}
      {deleteMessage && <p>{deleteMessage}</p>}

      {loggedInUser && (
        <div>
          <h2>Logged in user</h2>
          <p><strong>Email:</strong> {loggedInUser.email}</p>
          <p><small>Account created at {new Date(loggedInUser.createdAt).toLocaleTimeString()}</small></p>
          <button type="button" onClick={onDeleteUser}>
            Delete user
          </button>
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
          rules={{ required: 'Password is required' }}
          render={({ field }) => (
            <TextInput
              label="Password"
              type="password"
              value={field.value}
              onChange={field.onChange}
              placeholder="Your password"
              showClear={false}
            />
          )}
        />
        <div className="validation">
          {formState.errors.password && <small className="error">{formState.errors.password.message}</small>}
        </div>

        <button type="submit" disabled={formState.isSubmitting}>Login</button>
      </form>
    </div>
  )
}
