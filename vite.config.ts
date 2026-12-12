import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Local contact-inbox API for dev/preview (production uses /api/* serverless
// functions → Supabase). Stores messages in .data/messages.json (git-ignored).
function contactApi(): Plugin {
  const dir = join(process.cwd(), '.data')
  const file = join(dir, 'messages.json')
  const read = () => { try { return JSON.parse(readFileSync(file, 'utf8')) } catch { return [] } }
  const write = (list: unknown) => { mkdirSync(dir, { recursive: true }); writeFileSync(file, JSON.stringify(list, null, 2)) }
  const code = () => process.env.ADMIN_CODE || '202103044@m'
  const handle = (req: any, res: any) => {
    let body = ''
    req.on('data', (c: Buffer) => (body += c))
    req.on('end', () => {
      let data: any = {}
      try { data = JSON.parse(body || '{}') } catch { /* ignore */ }
      const json = (status: number, obj: unknown) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)) }
      const path = (req.url || '').replace(/^\/api/, '')
      if (path === '/contact') {
        const { name, email, subject, message } = data
        if (!name?.trim() || !message?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) return json(400, { error: 'Invalid' })
        const list = read()
        list.unshift({ id: `srv-${Date.now()}`, name, email, subject: subject || 'General', message, read: false, created_at: new Date().toISOString() })
        write(list)
        return json(200, { stored: 'server' })
      }
      if (path === '/admin-messages') {
        if (data.code !== code()) return json(401, { error: 'Unauthorized' })
        const list = read()
        if (data.action === 'list') return json(200, { messages: list })
        if (data.action === 'read') write(list.map((m: any) => (m.id === data.id ? { ...m, read: !!data.read } : m)))
        if (data.action === 'delete') write(list.filter((m: any) => m.id !== data.id))
        return json(200, { ok: true })
      }
      json(404, { error: 'Not found' })
    })
  }
  return {
    name: 'contact-api',
    configureServer(server) { server.middlewares.use('/api', handle as never) },
    configurePreviewServer(server) { server.middlewares.use('/api', handle as never) },
  }
}

export default defineConfig({
  plugins: [react(), contactApi()],
  server: { host: '0.0.0.0', allowedHosts: true },
  preview: { host: '0.0.0.0', allowedHosts: true },
})
