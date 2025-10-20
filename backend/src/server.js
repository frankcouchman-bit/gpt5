import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import fetch from 'node-fetch'
import jwt from 'jsonwebtoken'

const app = express()
const PORT = process.env.BACKEND_PORT || 4000
const API = process.env.VITE_API_BASE || process.env.PUBLIC_API_URL || 'http://localhost:8787'
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret'

app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())
app.use(cors({ origin: true, credentials: true }))

// Health
app.get('/api/health', (_, res) => res.json({ ok: true, ts: new Date().toISOString() }))

// Auth: magic link (proxy to Worker)
app.post('/api/auth/magic-link', async (req, res) => {
  try {
    const r = await fetch(`${API}/auth/magic-link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: req.body.email, redirect: req.body.redirect })
    })
    const data = await r.json().catch(() => ({}))
    res.status(r.status).json(data)
  } catch (e) {
    res.status(500).json({ error: 'Magic link error' })
  }
})

// Set tokens into http-only cookies (front-end can alternatively read query params from Worker redirect)
app.post('/api/auth/set-tokens', (req, res) => {
  const { access_token, refresh_token } = req.body || {}
  if (!access_token) return res.status(400).json({ error: 'No token' })
  // Optionally sign our own session cookie bound to the Supabase access token
  const session = jwt.sign({ sub: 'supabase', at: access_token }, JWT_SECRET, { expiresIn: '1d' })
  res.cookie('ss_session', session, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 86400000 })
  res.json({ ok: true })
})

// Profile / quotas (proxy to Worker /api/profile)
app.get('/api/user/profile', async (req, res) => {
  try {
    const r = await fetch(`${API}/api/profile`, {
      headers: { 'Authorization': req.headers.authorization || '' }
    })
    const data = await r.json().catch(() => ({}))
    res.status(r.status).json(data)
  } catch (e) {
    res.status(500).json({ error: 'Profile error' })
  }
})

// Generate draft (proxy to Worker /api/draft)
app.post('/api/draft', async (req, res) => {
  try {
    const r = await fetch(`${API}/api/draft`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': req.headers.authorization || '' },
      body: JSON.stringify(req.body || {})
    })
    const data = await r.json().catch(() => ({}))
    res.status(r.status).json(data)
  } catch (e) {
    res.status(500).json({ error: 'Draft generation error' })
  }
})

// Tools proxy examples (readability)
app.post('/api/tools/readability', async (req, res) => {
  try {
    const r = await fetch(`${API}/api/tools/readability`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': req.headers.authorization || '' },
      body: JSON.stringify(req.body || {})
    })
    const data = await r.json().catch(() => ({}))
    res.status(r.status).json(data)
  } catch (e) {
    res.status(500).json({ error: 'Tool error' })
  }
})

app.listen(PORT, () => console.log(`[backend] http://localhost:${PORT}`))
