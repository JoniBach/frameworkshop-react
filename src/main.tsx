import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { Root } from './App.tsx'
import InputExample from './pages/InputExample'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Root />}>
          <Route path="/" element={<App />} />
          <Route path="/input-example" element={<InputExample />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
