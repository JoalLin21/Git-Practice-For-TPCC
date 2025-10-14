// api.js — tiny wrapper around fetch so App.jsx stays clean.
// BASE_URL can be overridden via Vite env var: VITE_API_BASE
const BASE_URL = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

// GET /health — used by the "Check Backend Health" button
export async function health() {
  const res = await fetch(`${BASE_URL}/health`)
  if (!res.ok) throw new Error('Health check failed')
  return res.json() // → { status: 'ok' }
}

// POST /extract — send {text} and receive {keywords: string[]}
export async function extractKeywords(text) {
  const res = await fetch(`${BASE_URL}/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })
  if (!res.ok) throw new Error('Extract failed')
  return res.json() // → { keywords: [...] }
}
