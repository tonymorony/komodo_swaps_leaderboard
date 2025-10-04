import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { getTrafficSource, initAnalytics, track } from './lib/analytics.ts'

function Bootstrap() {
  useEffect(() => {
    const apiKey = import.meta.env.VITE_AMPLITUDE_API_KEY as string | undefined
    initAnalytics(apiKey)
    const src = getTrafficSource()
    track('page_view', { ...src, path: window.location.pathname })
  }, [])
  return <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Bootstrap />
  </StrictMode>,
)
