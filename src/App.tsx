import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Navigation() {
  return (
    <nav style={{ display: 'grid', gap: '0.75rem', justifyContent: 'center', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="http://localhost:3001/">Angular</a>
        <a href="http://localhost:3002/">React</a>
        <a href="http://localhost:3003/">Vue</a>
        <a href="http://localhost:3004/">Svelte</a>
        <a href="http://localhost:3005/">Solid</a>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/">Home</Link>
        <Link to="/input-example">Example</Link>
        <Link to="/auth/register">Register</Link>
        <Link to="/auth/login">Login</Link>
      </div>
    </nav>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export function Root() {
  return (
    <>
      <Navigation />
      <Outlet />
    </>
  )
}

export default App
