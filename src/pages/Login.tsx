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
  const [deleteStatus, setDeleteStatus] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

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
      setDeleteStatus(null)
      reset({ email: data.email, password: '' })
    } catch (err) {
      console.error('Error logging in user', err)
      setError((err as Error).message)
      setLoggedInUser(null)
      setDeleteStatus(null)
      reset({ email: data.email, password: '' })
    }
  }

  const onSignOut = () => {
    setLoggedInUser(null)
    setError(null)
    setDeleteStatus(null)
    reset({ email: '', password: '' })
  }

  const onDeleteUser = async () => {
    if (!loggedInUser) return

    setIsDeleting(true)
    setError(null)
    setDeleteStatus(null)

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

      setDeleteStatus(`Deleted user ${loggedInUser.email}`)
      setLoggedInUser(null)
      reset({ email: '', password: '' })
    } catch (err) {
      console.error('Error deleting user', err)
      setError((err as Error).message)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="input-example">
      <h1>Login</h1>

      <p>
        Log in by sending an email and password to the Deno backend. The backend verifies the password against the stored password hash in Deno KV.
      </p>

      {error && <p className="error">Login failed: {error}</p>}
      {deleteStatus && <p>{deleteStatus}</p>}

      {loggedInUser && (
        <div>
          <h2>Logged in user</h2>
          <p><strong>Email:</strong> {loggedInUser.email}</p>
          <p><small>Created at {new Date(loggedInUser.createdAt).toLocaleTimeString()}</small></p>
          <button type="button" onClick={onSignOut}>Sign out</button>
          <button type="button" onClick={onDeleteUser} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete user'}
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
          rules={{
            required: 'Password is required',
          }}
          render={({ field }) => (
            <TextInput
              label="Password"
              type="password"
              value={field.value}
              onChange={field.onChange}
              placeholder="Enter your password"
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
