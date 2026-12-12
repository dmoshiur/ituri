import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Cpu, Database, Mail, Server, Globe, Code2, Gamepad2, Boxes } from 'lucide-react'
import { Reveal, CTASection, useReveal, Mark } from '../components/ui'
import { Chars, Words, SceneTag } from '../components/Kinetic'
import HeroCanvas from '../components/HeroCanvas'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/motion'
import { ECOSYSTEM, PRODUCTS, SERVICES, FOUNDER, SITE } from '../data/content'

const PROCESS = [
  { n: '01', t: 'Understand', d: 'We break down the problem the way an engineer does: goals, constraints, the moments that matter.' },
  { n: '02', t: 'Architect', d: 'Systems, data and infrastructure designed as one blueprint before a single line ships.' },
  { n: '03', t: 'Build', d: 'Software and infrastructure built in a controlled pipeline — consistent, testable, revisable.' },
  { n: '04', t: 'Operate', d: 'Deployed, monitored and maintained. Ready to launch, ready to last.' },
]
const ICONS = [Code2, Database, Server, Globe, Mail, Cpu, Boxes, Gamepad2]

/** Lightweight 2D network canvas for the infrastructure scene (DPR-capped, pauses off-screen). */
function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (prefersReduced()) return
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    let raf = 0, running = true, w = 0, h = 0
    const dpr = Math.min(window.devicePixelRatio, 1.5)
    const N = window.innerWidth < 768 ? 34 : 64
    type P = { x: number; y: number; vx: number; vy: number }
    let pts: P[] = []
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pts = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28 }))
    }
    resize(); window.addEventListener('resize', resize)
    const io = new IntersectionObserver(([e]) => { running = e.isIntersecting }, { threshold: 0 }); io.observe(canvas)
    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!running || document.hidden) return
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1
        ctx.fillStyle = 'rgba(242,236,223,.7)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2); ctx.fill()
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < 130) { ctx.strokeStyle = `rgba(255,90,38,${(1 - d / 130) * .28})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() }
      }
    }
    draw()
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full opacity-60" aria-hidden="true" />
}

export default function Home() {
  useReveal()
  const mainRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReduced()) return
    let mmRef: ReturnType<typeof gsap.matchMedia> | null = null
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia(); mmRef = mm

      // ── Hero entrance: character-by-character masked reveal ──────────────
      gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.85 })
        .from('.hero .char', { yPercent: 115, duration: 1.1, stagger: 0.022 }, 0.15)
        .from('.hero-eyebrow', { opacity: 0, y: 18, duration: .8 }, 0.3)
        .from('.hero-sub, .hero-ctas, .hero-scrollcue', { opacity: 0, y: 26, duration: .9, stagger: 0.12 }, 0.65)

      // ── Hero exit: scroll-linked dolly / parallax / typography drift ────
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
        .to('.hero-bg', { yPercent: 14, scale: 1.12, ease: 'none' }, 0)
        .to('.hero-title', { yPercent: -16, letterSpacing: '.04em', ease: 'none' }, 0)
        .to('.hero-content', { opacity: 0.15, ease: 'none' }, 0)

      // ── Manifesto: word-by-word scrub (scroll writes the statement) ─────
      gsap.fromTo('.manifesto .mword', { opacity: 0.13 }, {
        opacity: 1, stagger: 0.06, ease: 'none',
        scrollTrigger: { trigger: '.manifesto', start: 'top 78%', end: 'bottom 45%', scrub: true },
      })
      gsap.from('.process-step', {
        y: 44, opacity: 0, stagger: 0.12, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: '.process-grid', start: 'top 80%' },
      })

      // ── Scene: Ecosystem — pinned horizontal journey (desktop) ──────────
      mm.add('(min-width: 1024px)', () => {
        const track = document.querySelector<HTMLElement>('.eco-track')
        if (!track) return
        const getX = () => -(track.scrollWidth - window.innerWidth)
        const tween = gsap.to(track, {
          x: getX, ease: 'none',
          scrollTrigger: { trigger: '.eco-pin', start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
        })
        gsap.utils.toArray<HTMLElement>('.eco-panel img').forEach(img => {
          gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
        })
        return () => { tween.scrollTrigger?.kill(); tween.kill() }
      })
      // Mobile ecosystem: vertical mask reveals (story continues, no pinning)
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.eco-panel').forEach(p => {
          gsap.from(p, { y: 60, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 85%' } })
          const img = p.querySelector('img')
          if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } })
        })
      })

      // ── Scene: Products — pinned crossfade showcase (desktop) ───────────
      mm.add('(min-width: 1024px)', () => {
        const slides = gsap.utils.toArray<HTMLElement>('.prod-slide')
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.prod-pin', start: 'top top', end: '+=260%', pin: true, scrub: 1, anticipatePin: 1 } })
        slides.forEach((s, i) => {
          if (i === 0) return
          tl.fromTo(s, { clipPath: 'inset(0 0 100% 0)', visibility: 'visible' }, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power2.inOut' })
            .fromTo(s.querySelector('.prod-inner'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out' }, '<.35')
        })
        tl.fromTo('.prod-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
        return () => { tl.scrollTrigger?.kill(); tl.kill() }
      })
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.prod-slide').forEach(s => {
          gsap.from(s.querySelector('.prod-inner'), { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 82%' } })
        })
      })

      // ── Scene: Infrastructure — parallax depth + circuit line draw ──────
      gsap.fromTo('.infra-bg', { yPercent: -12, scale: 1.15 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.infra', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('.circuit-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', transformOrigin: 'left center', scrollTrigger: { trigger: '.infra', start: 'top 65%', end: 'bottom 70%', scrub: true } })
      gsap.from('.infra-layer', { y: 46, opacity: 0, stagger: 0.1, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: '.infra-layers', start: 'top 82%' } })

      // ── Scene: Founder — mask reveal of the real portrait ────────────────
      gsap.fromTo('.founder-frame', { clipPath: 'inset(18% 14% 18% 14%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: '.founder-scene', start: 'top 85%', end: 'top 25%', scrub: true },
      })
      gsap.fromTo('.founder-portrait', { scale: 1.05, yPercent: -1.5 }, { scale: 1.05, yPercent: 1.5, ease: 'none', scrollTrigger: { trigger: '.founder-scene', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.founder-name .char', { yPercent: 110, stagger: 0.018, duration: .8, ease: 'power4.out', scrollTrigger: { trigger: '.founder-name', start: 'top 85%' } })
      gsap.from('.founder-fade', { y: 30, opacity: 0, stagger: 0.12, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: '.founder-scene', start: 'top 55%' } })

      // ── Scene: Vision — pinned scale finale ──────────────────────────────
      mm.add('(min-width: 768px)', () => {
        gsap.timeline({ scrollTrigger: { trigger: '.vision-pin', start: 'top top', end: '+=120%', pin: true, scrub: 1, anticipatePin: 1 } })
          .fromTo('.vision-bg', { scale: 1.28 }, { scale: 1, ease: 'none' }, 0)
          .fromTo('.vision-title', { scale: .82, opacity: .25 }, { scale: 1, opacity: 1, ease: 'none' }, 0)
          .fromTo('.vision-line', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
      })
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo('.vision-bg', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.vision-pin', start: 'top bottom', end: 'bottom top', scrub: true } })
        gsap.from('.vision-title', { y: 44, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.vision-pin', start: 'top 70%' } })
      })

      // ── Services rows stagger ────────────────────────────────────────────
      gsap.from('.svc-row', { y: 36, opacity: 0, stagger: 0.07, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.svc-list', start: 'top 85%' } })

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      return () => { window.removeEventListener('load', refresh) }
    }, mainRef)
    return () => { mmRef?.revert(); ctx.revert() }
  }, [])

  return (<main ref={mainRef}>
    {/* ═══ SCENE 0 — CINEMATIC HERO (WebGL networked core) ═══ */}
    <section className="hero grain relative flex min-h-[100svh] flex-col overflow-hidden">
      <img src="/images/hero-infrastructure.jpg" alt="ITURI TECH digital infrastructure" className="hero-bg absolute inset-0 h-full w-full scale-105 object-cover" fetchPriority="high" />
      <HeroCanvas />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/25 to-ink" />
      <div className="hero-content relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-5 pb-14 pt-36 md:px-10">
        <p className="hero-eyebrow eyebrow">ITURI TECH — Technology & Digital Infrastructure</p>
        <h1 className="hero-title mt-6 font-serif font-light leading-[.95]" style={{ fontSize: 'clamp(3rem,9.5vw,8.5rem)' }}>
          <Chars text="Technology" /><br />
          <span className="text-ember"><Chars text="beyond" /></span>{' '}<Chars text="boundaries." />
        </h1>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="hero-sub max-w-xl text-base leading-relaxed text-paper/80 md:text-lg">
            ITURI TECH is a technology company building the digital foundations of tomorrow — software, cloud infrastructure, hosting, email systems and intelligent technology, as one interconnected ecosystem.
          </p>
          <div className="hero-ctas flex flex-wrap gap-4">
            <Link to="/products" className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">Explore Our Ecosystem <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link>
            <Link to="/contact" className="rounded-full border border-paper/50 px-7 py-3.5 text-[.72rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">Contact</Link>
          </div>
        </div>
        <div className="hero-scrollcue mt-14 flex items-center gap-4 border-t border-paper/20 pt-5">
          <span className="scroll-line block h-10 w-px bg-ember" />
          <p className="text-[.65rem] uppercase tracking-[.35em] text-paper/60">Scroll — the ecosystem unfolds</p>
        </div>
      </div>
    </section>

    {/* marquee */}
    <div className="overflow-hidden border-y border-line py-4" aria-hidden="true">
      <div className="marquee gap-0">{[0, 1].map(k => <span key={k} className="flex shrink-0 items-center gap-8 pr-8 font-serif text-xl italic text-paper/50 md:text-2xl">{['Software', 'Cloud', 'Servers', 'Email', 'AI Systems', 'Digital Products', 'Interactive Technology'].map(w => <span key={w} className="flex items-center gap-8">{w}<span className="h-1.5 w-1.5 rounded-full bg-ember" /></span>)}</span>)}</div>
    </div>

    {/* ═══ SCENE 1 — BRAND INTRODUCTION (scroll writes the manifesto) ═══ */}
    <section className="manifesto mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
      <SceneTag n="I" label="The Company" />
      <h2 className="mt-10 max-w-5xl font-serif text-3xl font-light leading-snug md:text-5xl lg:text-[3.4rem]">
        <Words text="We don’t wait for the future to arrive to build for it. We build it — system by system, product by product — before it is needed. That’s not a shortcut. That’s a new craft." />
      </h2>
      <div className="process-grid mt-14 grid gap-10 md:grid-cols-4">
        {PROCESS.map(p => (
          <div key={p.n} className="process-step border-t border-line pt-6">
            <p className="font-serif text-lg italic text-ember">{p.n} — {p.t}</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">{p.d}</p>
          </div>
        ))}
      </div>
      <Reveal><p className="mt-14 max-w-3xl text-base leading-relaxed text-paper/70 md:text-lg">
        ITURI TECH works across software development, digital infrastructure, cloud services, email systems and intelligent technologies. Not as separate offerings — as one ecosystem, where the software we write runs on infrastructure we operate. <Link to="/about" className="link-line text-paper">More about the company →</Link>
      </p></Reveal>
    </section>

    {/* ═══ SCENE 2 — ECOSYSTEM (pinned horizontal journey on desktop) ═══ */}
    <section className="eco-pin relative overflow-hidden border-t border-line bg-coal">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 lg:absolute lg:left-0 lg:right-0 lg:top-0 lg:z-10 lg:pt-16">
        <SceneTag n="II" label="Our Ecosystem — Scroll" />
        <h2 className="mb-3 mt-8 font-serif text-4xl font-light md:text-6xl">One ecosystem, <em className="text-ember">eight territories.</em></h2>
        <p className="max-w-xl text-paper/65">Every territory connects to the others. This is how a technology company — not a single product — is built.</p>
      </div>
      <div className="eco-track flex flex-col gap-16 px-5 py-16 md:px-10 lg:h-[100svh] lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:py-0 lg:pl-[42vw] lg:pr-[8vw]">
        {ECOSYSTEM.map((e, i) => {
          const Icon = ICONS[i]
          return (
            <article key={e.name} className="eco-panel shrink-0 lg:w-[62vw] lg:pr-[7vw] xl:w-[54vw]">
              <div className="overflow-hidden">
                <Link to={`/services/${e.slug}`}><img src={e.image} alt={e.name} loading="lazy" className="aspect-[16/9] w-full scale-[1.12] object-cover" /></Link>
              </div>
              <div className="mt-6 flex items-start gap-5">
                <p className="flex items-center gap-3 text-ember"><Icon size={22} /><span className="font-serif text-xl italic">{String(i + 1).padStart(2, '0')} / 08</span></p>
                <div>
                  <h3 className="font-serif text-3xl font-light leading-tight md:text-4xl">{e.name}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-paper/65">{e.desc}</p>
                  <Link to={`/services/${e.slug}`} className="link-line mt-5 inline-flex items-center gap-2 text-[.7rem] uppercase tracking-[.25em]">Explore <ArrowUpRight size={14} /></Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>

    {/* ═══ SCENE 3 — PRODUCTS (pinned crossfade showcase on desktop) ═══ */}
    <section className="prod-pin relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute left-5 top-20 z-20 md:left-10 lg:top-24">
        <SceneTag n="III" label="Featured Products" />
        <h2 className="mt-6 font-serif text-4xl font-light md:text-6xl">Born <em className="text-ember">here.</em></h2>
        <p className="mt-3 max-w-sm text-sm text-paper/60">Actual products in active development — shown honestly, with their real status.</p>
      </div>
      <div className="relative lg:h-[100svh]">
        {PRODUCTS.map((p, i) => (
          <article key={p.slug} className="prod-slide relative w-full lg:absolute lg:inset-0 lg:h-full" style={{ zIndex: i + 1, visibility: i === 0 ? 'visible' : undefined }}>
            <img src={p.image} alt="" loading="lazy" className="absolute inset-0 hidden h-full w-full object-cover opacity-35 lg:block" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/70 to-ink/20 lg:block" />
            <div className="prod-inner relative flex flex-col justify-center px-5 py-16 md:px-10 lg:h-full lg:max-w-[1600px] lg:py-0 mx-auto w-full">
              <p className="font-serif text-lg italic text-ember">{String(i + 1).padStart(2, '0')} <span className="text-paper/40">/ {String(PRODUCTS.length).padStart(2, '0')}</span></p>
              <div className="mt-5 flex items-center gap-5">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-paper/40 font-serif text-2xl italic md:h-20 md:w-20 md:text-3xl">{p.mark}</span>
                <h3 className="font-serif font-light leading-none" style={{ fontSize: 'clamp(2.4rem,6.5vw,5.5rem)' }}>{p.name}</h3>
              </div>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg">{p.short}</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <span className="rounded-full border border-ember/60 px-4 py-1.5 text-[.62rem] uppercase tracking-[.18em] text-ember">{p.status}</span>
                <span className="text-[.65rem] uppercase tracking-[.2em] text-smoke">{p.category}</span>
                <Link to={`/products/${p.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[.7rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">View Product <ArrowRight size={14} className="transition group-hover:translate-x-1" /></Link>
              </div>
              <img src={p.image} alt={p.name} loading="lazy" className="mt-10 aspect-[16/8] w-full object-cover lg:hidden" />
            </div>
          </article>
        ))}
        <div className="absolute bottom-10 left-5 right-5 z-20 hidden md:left-10 md:right-10 lg:block">
          <div className="prod-progress h-px origin-left bg-ember" />
        </div>
      </div>
    </section>

    {/* ── Services index ── */}
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <SceneTag n="IV" label="Services — What We Do" />
      <Reveal delay={60}><h2 className="mt-10 max-w-3xl font-serif text-4xl font-light md:text-6xl">Ways we bring <em className="text-ember">systems to life.</em></h2></Reveal>
      <div className="svc-list mt-14 border-t border-line">
        {SERVICES.slice(0, 5).map(s => (
          <Link key={s.slug} to={`/services/${s.slug}`} className="svc-row row-hover group grid gap-2 border-b border-line px-2 py-8 md:grid-cols-12 md:items-baseline md:px-4">
            <span className="font-serif italic text-ember md:col-span-1">{s.index}</span>
            <span className="font-serif text-2xl font-light md:col-span-4 md:text-3xl">{s.name}</span>
            <span className="row-sub text-sm leading-relaxed text-paper/60 md:col-span-6">{s.tag}</span>
            <ArrowUpRight className="row-arrow justify-self-end text-paper/50" />
          </Link>
        ))}
      </div>
      <Reveal delay={60}><Link to="/services" className="group mt-10 inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-3.5 text-[.72rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">All Services <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link></Reveal>
    </section>

    {/* ═══ SCENE 4 — INFRASTRUCTURE (parallax + live network canvas) ═══ */}
    <section className="infra grain relative overflow-hidden border-t border-line">
      <div className="infra-bg absolute inset-0"><img src="/images/hero-infrastructure.jpg" alt="" loading="lazy" className="h-full w-full object-cover opacity-25" /></div>
      <NetworkCanvas />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      <div className="relative mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <SceneTag n="V" label="Infrastructure & Engineering" />
        <Reveal delay={60}><h2 className="mt-10 max-w-4xl font-serif text-4xl font-light leading-tight md:text-6xl">Engineers first. <em className="text-ember">Infrastructure-native by design.</em></h2></Reveal>
        <Reveal delay={120}><p className="mt-6 max-w-2xl leading-relaxed text-paper/70">Most studios rent their ground. We build on our own — server infrastructure, cloud architecture, email systems, storage, deployment pipelines and API backbones, engineered as one discipline. Private configuration details stay private; the standard of the work does not.</p></Reveal>
        <div className="circuit-line mt-14 h-px w-full bg-gradient-to-r from-ember via-paper/50 to-transparent" />
        <div className="infra-layers mt-10 grid gap-10 md:grid-cols-3">
          {[
            { icon: Server, t: 'Servers & Deployment', d: 'Hosting, VPS, dedicated and private servers — deployment, administration and monitoring as a continuous practice.' },
            { icon: Database, t: 'Cloud, Storage & Data', d: 'Cloud architecture, private storage, backup systems and data management designed to survive hardware and time.' },
            { icon: Mail, t: 'Email & API Systems', d: 'Self-hosted email infrastructure and API backbones — the quiet systems everything else depends on.' },
          ].map(p => (
            <div key={p.t} className="infra-layer border-t border-paper/25 pt-6">
              <p.icon className="text-ember" size={26} />
              <h3 className="mt-4 font-serif text-2xl font-light italic">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ═══ SCENE 5 — FOUNDER (real portrait, mask reveal) ═══ */}
    <section id="founder" className="founder-scene mx-auto max-w-[1600px] overflow-hidden px-5 py-24 md:px-10 md:py-32">
      <SceneTag n="VI" label="About the Founder" />
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[540px]">
            {/* offset editorial frame layers */}
            <div className="pointer-events-none absolute -left-4 -top-4 h-full w-full border border-ember/40" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-5 -right-3 select-none font-serif text-[7rem] italic leading-none text-paper/[.06]" aria-hidden="true">M</div>
            <p className="pointer-events-none absolute -left-9 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[.6rem] uppercase tracking-[.4em] text-smoke xl:block" aria-hidden="true">Founder — ITURI TECH</p>
            <div className="founder-frame relative overflow-hidden bg-coal shadow-[0_35px_80px_-20px_rgba(0,0,0,.85)] will-change-[clip-path]">
              <img src={FOUNDER.portrait} alt={`${FOUNDER.name} — ${FOUNDER.role}`} className="founder-portrait aspect-square w-full object-cover object-center will-change-transform" loading="lazy" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <span className="bg-ember px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.25em] text-ink">Founder</span>
                <span className="font-serif text-lg italic text-paper/85">est. vision</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-5">
                <div>
                  <p className="font-serif text-xl italic leading-tight text-paper">{FOUNDER.name}</p>
                  <p className="mt-1 text-[.6rem] uppercase tracking-[.3em] text-paper/70">{FOUNDER.role}</p>
                </div>
                <span className="mb-1 hidden h-px flex-1 bg-paper/25 sm:block" aria-hidden="true" />
                <p className="font-serif text-sm italic text-ember">Technology Beyond Boundaries</p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 pl-1">
              <span className="h-px w-10 bg-ember" aria-hidden="true" />
              <p className="text-[.62rem] uppercase tracking-[.28em] text-smoke">The person behind the ecosystem</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <h2 className="founder-name font-serif font-light leading-[1.05]" style={{ fontSize: 'clamp(2.2rem,5vw,4.2rem)' }}>
            <span className="[&_.char-mask]:inline-block [&_.char-mask]:overflow-hidden [&_.char]:inline-block"><Chars text="Md Moshiur" className="founder-chars" /></span><br />
            <em className="text-ember"><Chars text="Rahman Mohi" /></em>
          </h2>
          <p className="founder-fade eyebrow mt-5 !text-ember">{FOUNDER.role}</p>
          <p className="founder-fade mt-7 max-w-2xl text-lg leading-relaxed text-paper/75">{FOUNDER.bio}</p>
          <blockquote className="founder-fade mt-8 border-l-2 border-ember pl-6 font-serif text-2xl font-light italic leading-snug text-paper/90">“{FOUNDER.quote}”</blockquote>
          <div className="founder-fade mt-8 flex flex-wrap gap-2">{FOUNDER.interests.map(t => <span key={t} className="rounded-full border border-line px-4 py-2 text-[.65rem] uppercase tracking-[.18em] text-paper/70">{t}</span>)}</div>
          <div className="founder-fade mt-8">
            <p className="text-sm text-paper/60">Selected work: {PRODUCTS.slice(0, 4).map(p => p.name).join(' · ')}</p>
            <div className="mt-4 flex flex-wrap gap-4">{SITE.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-line text-[.7rem] uppercase tracking-[.2em] text-paper/75">{s.label}</a>)}</div>
          </div>
        </div>
      </div>
    </section>

    {/* ═══ SCENE 6 — VISION (pinned scale finale) ═══ */}
    <section className="vision-pin grain relative overflow-hidden border-t border-line">
      <div className="vision-bg absolute inset-0">
        <img src="/images/vision-horizon.jpg" alt="ITURI TECH vision — horizon of connected systems" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
      </div>
      <div className="relative flex min-h-[100svh] flex-col items-start justify-center mx-auto w-full max-w-[1600px] px-5 py-32 md:px-10">
        <SceneTag n="VII" label="Our Vision" />
        <h2 className="vision-title mt-10 max-w-4xl origin-left font-serif font-light leading-[1.05]" style={{ fontSize: 'clamp(2.4rem,6vw,5rem)' }}>
          Accessible, reliable, useful technology — <em className="text-ember">built to outlast trends.</em>
        </h2>
        <div className="vision-line mt-10 h-px w-56 origin-left bg-ember" />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/85">ITURI TECH is building toward a future where powerful digital infrastructure is not reserved for the largest companies — where a founder, a school, or a community can stand on the same quality of ground. Software, cloud, email and AI, connected as one ecosystem.</p>
        <div className="mt-10 flex justify-start"><Mark className="h-12 w-12 opacity-80" /></div>
      </div>
    </section>

    {/* ═══ SCENE 7 — CONTACT ═══ */}
    <CTASection />
  </main>)
}
