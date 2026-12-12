// Vercel serverless: receive a contact message → Supabase (service role).
// No login for visitors. If Supabase env vars are absent, returns
// { stored: 'local' } and the website falls back to browser storage.
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { name, email, subject, message } = req.body || {}
  if (!name?.trim() || !message?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || ''))
    return res.status(400).json({ error: 'Invalid name, email or message.' })
  if (!SUPABASE_URL || !SERVICE_KEY) return res.status(200).json({ stored: 'local' })
  const r = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
    method: 'POST',
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ name: String(name).slice(0, 120), email: String(email).slice(0, 160), subject: String(subject || 'General').slice(0, 160), message: String(message).slice(0, 5000) }),
  })
  if (!r.ok) return res.status(502).json({ error: 'Storage unavailable' })
  return res.status(200).json({ stored: 'server' })
}
