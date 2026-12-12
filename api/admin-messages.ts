// Vercel serverless: hidden admin inbox API. The URL alone is not the key —
// every action requires the admin code (set ADMIN_CODE in Vercel env;
// a default exists so the owner can get in before configuring it).
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const ADMIN_CODE = process.env.ADMIN_CODE || '202103044@m'

const headers = () => ({ apikey: SERVICE_KEY!, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json' })

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { code, action, id, read } = req.body || {}
  if (code !== ADMIN_CODE) return res.status(401).json({ error: 'Unauthorized' })
  if (!SUPABASE_URL || !SERVICE_KEY) return res.status(501).json({ error: 'Inbox storage not configured' })
  const base = `${SUPABASE_URL}/rest/v1/contact_messages`
  if (action === 'list') {
    const r = await fetch(`${base}?select=*&order=created_at.desc&limit=200`, { headers: headers() })
    return res.status(200).json({ messages: r.ok ? await r.json() : [] })
  }
  if (action === 'read') {
    await fetch(`${base}?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', headers: { ...headers(), Prefer: 'return=minimal' }, body: JSON.stringify({ read: !!read }) })
    return res.status(200).json({ ok: true })
  }
  if (action === 'delete') {
    await fetch(`${base}?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE', headers: { ...headers(), Prefer: 'return=minimal' } })
    return res.status(200).json({ ok: true })
  }
  return res.status(400).json({ error: 'Unknown action' })
}
