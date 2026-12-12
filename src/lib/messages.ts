// Contact-message system.
// Production path: /api/contact + /api/admin-messages (Vercel functions →
// Supabase, service-role only). If the API is not configured, messages fall
// back to this browser's localStorage so the flow still works end-to-end in
// preview — turn on Supabase + set env vars for a real cross-device inbox.
export type MessageItem = {
  id: string; name: string; email: string; subject: string; message: string;
  created_at: string; read: boolean; source: 'server' | 'local';
}

const KEY = 'ituri_messages_v1'
// SHA-256 of the admin code — used ONLY for the offline local fallback.
// The real check happens server-side in /api/admin-messages.
const ADMIN_CODE_HASH = 'a0f8dea3061c3d93e7e55c34fd40ae625931bd6dc0fd67d74696931c7d47845e'

function readLocal(): MessageItem[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
function writeLocal(list: MessageItem[]) { localStorage.setItem(KEY, JSON.stringify(list)) }

export async function verifyCodeLocal(code: string): Promise<boolean> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code))
  const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')
  return hex === ADMIN_CODE_HASH
}

export async function submitMessage(data: { name: string; email: string; subject: string; message: string }): Promise<{ mode: 'server' | 'local' }> {
  try {
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (r.ok) { const j = await r.json().catch(() => ({})); if (j?.stored !== 'local') return { mode: 'server' } }
    throw new Error('local')
  } catch {
    const list = readLocal()
    list.unshift({ id: `local-${Date.now()}`, ...data, created_at: new Date().toISOString(), read: false, source: 'local' })
    writeLocal(list)
    return { mode: 'local' }
  }
}

export async function fetchMessages(code: string): Promise<{ ok: boolean; messages: MessageItem[]; mode: 'server' | 'local'; error?: string }> {
  try {
    const r = await fetch('/api/admin-messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, action: 'list' }) })
    if (r.status === 401) return { ok: false, messages: [], mode: 'server', error: 'Wrong code. Try again.' }
    if (r.ok) { const j = await r.json(); return { ok: true, mode: 'server', messages: (j.messages || []).map((m: MessageItem) => ({ ...m, source: 'server' as const })) } }
    throw new Error('local')
  } catch {
    if (!(await verifyCodeLocal(code))) return { ok: false, messages: [], mode: 'local', error: 'Wrong code. Try again.' }
    return { ok: true, mode: 'local', messages: readLocal() }
  }
}

export async function mutateMessage(code: string, id: string, action: 'read' | 'delete', read?: boolean) {
  if (!id.startsWith('local-')) {
    try { await fetch('/api/admin-messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, action, id, read }) }); return } catch { /* fall through */ }
  }
  const list = readLocal()
  writeLocal(action === 'delete' ? list.filter(m => m.id !== id) : list.map(m => m.id === id ? { ...m, read: !!read } : m))
}
