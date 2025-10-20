const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export function bearer(){
  const token = localStorage.getItem('sb_access_token') || ''
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function getProfile(){
  const r = await fetch(`${BASE}/api/profile`, { headers: { ...bearer() } })
  if (r.status === 404) {
    // Try through backend proxy if direct worker path not present
    const rb = await fetch(`${BASE}/api/user/profile`, { headers: { ...bearer() } })
    return rb.json()
  }
  return r.json()
}

export async function sendMagicLink(email){
  // Prefer Worker path
  let r = await fetch(`${BASE}/auth/magic-link`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, redirect: window.location.origin })
  })
  if (!r.ok){
    // Fallback to backend proxy
    r = await fetch(`${BASE.replace(/\/$/, '')}/api/auth/magic-link`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, redirect: window.location.origin })
    })
  }
  return r.json()
}

export async function generateDraft(payload){
  const r = await fetch(`${BASE}/api/draft`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...bearer() }, body: JSON.stringify(payload)
  })
  if (r.status === 404){
    const rb = await fetch(`${BASE.replace(/\/$/, '')}/api/draft`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...bearer() }, body: JSON.stringify(payload)
    })
    return rb.json()
  }
  return r.json()
}
