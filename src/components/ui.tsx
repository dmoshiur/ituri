import { useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap } from '../lib/motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X, ArrowRight } from 'lucide-react'
import { SITE, PRODUCTS, SERVICES } from '../data/content'

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-img')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  })
}
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}
export function Mark({ className = 'h-9 w-9' }: { className?: string }) {
  return (<svg viewBox="0 0 64 64" className={className} aria-hidden="true"><g stroke="#ff5a26" strokeWidth="3" strokeLinecap="round"><line x1="32" y1="4" x2="32" y2="16"/><line x1="12" y1="12" x2="20" y2="21"/><line x1="52" y1="12" x2="44" y2="21"/><line x1="4" y1="32" x2="16" y2="32"/><line x1="60" y1="32" x2="48" y2="32"/></g><path d="M22 58 V26 a10 10 0 0 1 20 0 V58" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg>)
}

const NAV = [
  { to: '/about', label: 'About' }, { to: '/products', label: 'Products' }, { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' }, { to: '/innovation', label: 'Innovation' }, { to: '/projects', label: 'Projects' }, { to: '/contact', label: 'Contact' },
]
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  useEffect(() => { setOpen(false) }, [loc.pathname])
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open ])
  return (<>
    <div id="scroll-progress" className="fixed inset-x-0 top-0 z-[80] h-[2px] bg-ember" aria-hidden="true" />
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-line' : ''}`}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="ITURI TECH home"><Mark /><span className="text-sm font-bold tracking-[.25em]">ITURI<span className="text-ember">TECH</span></span></Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map(n => <NavLink key={n.to} to={n.to} className={({ isActive }) => `link-line text-[.7rem] uppercase tracking-[.22em] ${isActive ? 'text-ember' : 'text-paper/80'}`}>{n.label}</NavLink>)}
          <Link to="/contact" className="rounded-full border border-paper/40 px-5 py-2 text-[.7rem] uppercase tracking-[.22em] transition hover:border-ember hover:bg-ember hover:text-ink">Start a Project</Link>
        </nav>
        <button onClick={() => setOpen(true)} className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
      </div>
    </header>
    <div className={`fixed inset-0 z-[70] flex flex-col bg-ink transition-all duration-500 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} role="dialog" aria-modal="true">
      <div className="flex items-center justify-between px-5 py-4"><span className="flex items-center gap-3"><Mark /><span className="text-sm font-bold tracking-[.25em]">ITURI<span className="text-ember">TECH</span></span></span>
      <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30" aria-label="Close menu"><X size={20} /></button></div>
      <nav className="flex flex-1 flex-col justify-center gap-1 px-8" aria-label="Mobile">
        {[{ to: '/', label: 'Home' }, ...NAV].map((n, i) => <Link key={n.to} to={n.to} style={{ transitionDelay: `${i * 50}ms` }} className={`border-b border-line py-4 font-serif text-4xl italic transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>{n.label}</Link>)}
      </nav>
      <p className="px-8 pb-10 eyebrow">{SITE.tagline}</p>
    </div>
  </>)
}

export function Footer() {
  const col = (title: string, links: [string, string][]) => (
    <div><p className="eyebrow mb-5">{title}</p><ul className="space-y-3">{links.map(([l, t]) => <li key={t + l}><Link to={t} className="link-line text-sm text-paper/75">{l}</Link></li>)}</ul></div>
  )
  return (
    <footer className="relative overflow-hidden border-t border-line bg-coal">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2"><div className="flex items-center gap-3"><Mark className="h-11 w-11" /><span className="font-bold tracking-[.25em]">ITURI<span className="text-ember">TECH</span></span></div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65">A technology and digital infrastructure company — software, cloud, hosting, email and intelligent systems, built as one ecosystem.</p>
            <p className="mt-5 font-serif text-xl italic text-paper/90">“{SITE.tagline}”</p>
            <div className="mt-6 flex flex-wrap gap-2">{SITE.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 text-[.65rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">{s.label}</a>)}</div></div>
          {col('Company', [['About', '/about'], ['Meet the Founder', '/#founder'], ['Our Vision', '/about#vision'], ['Innovation', '/innovation'], ['Projects', '/projects'], ['Contact', '/contact']])}
          {col('Products', PRODUCTS.map(p => [p.name, `/products/${p.slug}`] as [string, string]))}
          {col('Solutions', [['Software Development', '/services/software-development'], ['Cloud Infrastructure', '/services/cloud-storage'], ['Hosting & Servers', '/services/hosting'], ['Email Solutions', '/services/email-infrastructure'], ['AI & Automation', '/services/ai-solutions']])}
          {col('Resources', [['Documentation', '/blog'], ['Blog', '/blog'], ['Support', '/contact'], ['Status Page', '/contact'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']])}
        </div>
        <div className="mt-16 select-none text-center font-serif leading-none text-paper/[.07]" style={{ fontSize: 'clamp(4rem,14vw,13rem)' }} aria-hidden="true">ITURI TECH</div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-[.68rem] uppercase tracking-[.2em] text-smoke md:flex-row">
          <p>© {new Date().getFullYear()} ITURI TECH. All rights reserved.</p>
          <p>{SITE.location}</p>
          <a href={`mailto:${SITE.email}`} className="link-line text-paper/80">{SITE.email}</a>
        </div>
      </div>
    </footer>
  )
}

export function PageHero({ eyebrow, title, sub, image }: { eyebrow: string; title: ReactNode; sub?: string; image?: string }) {
  useReveal()
  return (
    <section className="grain relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48">
      {image && <><img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" /><div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" /></>}
      <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="rise mt-6 max-w-5xl font-serif text-5xl font-light leading-[1.02] md:text-7xl lg:text-8xl" style={{ animationDelay: '80ms' }}>{title}</h1>
        {sub && <p className="rise mt-8 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg" style={{ animationDelay: '160ms' }}>{sub}</p>}
      </div>
    </section>
  )
}
export function Chapter({ n, label }: { n: string; label: string }) {
  return <Reveal><p className="eyebrow flex items-center gap-4"><span className="text-ember">{n}</span><span className="h-px w-12 bg-paper/25" />{label}</p></Reveal>
}
export function CTASection() {
  useReveal()
  return (
    <section className="grain relative overflow-hidden py-28 md:py-40">
      <img src="/images/vision-horizon.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      <div className="relative mx-auto max-w-[1600px] px-5 text-center md:px-10">
        <Reveal><div className="flex justify-center"><Mark className="h-14 w-14" /></div></Reveal>
        <Reveal delay={80}><h2 className="mx-auto mt-8 max-w-4xl font-serif text-4xl font-light leading-tight md:text-6xl">Your system is waiting <em className="text-ember">to be built.</em></h2></Reveal>
        <Reveal delay={160}><p className="mx-auto mt-6 max-w-xl text-paper/70">Tell us what you’re making — a product, a platform, or just an idea. We reply with next steps and an honest timeline.</p></Reveal>
        <Reveal delay={240}><div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">Start a Project <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link>
          <a href={`mailto:${SITE.email}`} className="rounded-full border border-paper/40 px-7 py-3.5 text-[.72rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">{SITE.email}</a>
        </div></Reveal>
      </div>
    </section>
  )
}
export function Loader() {
  const [n, setN] = useState(0); const [done, setDone] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(true); return }
    const t = setInterval(() => setN(v => { if (v >= 100) { clearInterval(t); setTimeout(() => setDone(true), 250); return 100 } return v + 4 }), 28)
    return () => clearInterval(t)
  }, [])
  if (done) return null
  return <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink" aria-hidden="true"><Mark className="h-16 w-16" /><p className="mt-6 text-sm font-bold tracking-[.3em]">ITURI<span className="text-ember">TECH</span></p><p className="mt-3 font-serif text-2xl italic text-paper/60">{n}%</p></div>
}
export { ArrowUpRight }
