import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Cpu, Database, Mail, Server, Globe, Code2, Gamepad2, Boxes } from 'lucide-react'
import { Reveal, Chapter, CTASection, useReveal, Mark } from '../components/ui'
import { ECOSYSTEM, PRODUCTS, SERVICES, FOUNDER, SITE } from '../data/content'

const PROCESS = [
  { n: '01', t: 'Understand', d: 'We break down the problem the way an engineer does: goals, constraints, the moments that matter.' },
  { n: '02', t: 'Architect', d: 'Systems, data and infrastructure designed as one blueprint before a single line ships.' },
  { n: '03', t: 'Build', d: 'Software and infrastructure built in a controlled pipeline — consistent, testable, revisable.' },
  { n: '04', t: 'Operate', d: 'Deployed, monitored and maintained. Ready to launch, ready to last.' },
]
const PILLARS = [
  { icon: Code2, t: 'Engineering first', d: 'Every system passes through an engineer’s judgment: architecture, data, failure modes, craft.' },
  { icon: Server, t: 'Infrastructure, not rented magic', d: 'We run servers, storage and email ourselves — so what we build stands on ground we understand.' },
  { icon: Cpu, t: 'Speed with discipline', d: 'We move fast because the system is structured — not because we skip the thinking.' },
]
const ICONS = [Code2, Database, Server, Globe, Mail, Cpu, Boxes, Gamepad2]

export default function Home() {
  useReveal()
  return (<main>
    {/* 01 — CINEMATIC HERO */}
    <section className="grain relative flex min-h-[100svh] flex-col overflow-hidden">
      <img src="/images/hero-infrastructure.jpg" alt="ITURI TECH digital infrastructure" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/35 to-ink" />
      <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-5 pb-14 pt-36 md:px-10">
        <p className="eyebrow rise">ITURI TECH — Technology & Digital Infrastructure</p>
        <h1 className="rise mt-6 font-serif font-light leading-[.95]" style={{ fontSize: 'clamp(3rem,9.5vw,8.5rem)', animationDelay: '100ms' }}>
          Technology<br />beyond <em className="text-ember">boundaries.</em>
        </h1>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="rise max-w-xl text-base leading-relaxed text-paper/75 md:text-lg" style={{ animationDelay: '200ms' }}>
            ITURI TECH is a technology company building the digital foundations of tomorrow — software, cloud infrastructure, hosting, email systems and intelligent technology, as one interconnected ecosystem.
          </p>
          <div className="rise flex flex-wrap gap-4" style={{ animationDelay: '300ms' }}>
            <Link to="/products" className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">Explore Our Ecosystem <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link>
            <Link to="/contact" className="rounded-full border border-paper/50 px-7 py-3.5 text-[.72rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">Contact</Link>
          </div>
        </div>
        <div className="mt-14 flex items-center gap-4 border-t border-paper/20 pt-5">
          <span className="scroll-line block h-10 w-px bg-ember" />
          <p className="text-[.65rem] uppercase tracking-[.35em] text-paper/60">Scroll — the ecosystem unfolds</p>
        </div>
      </div>
    </section>

    {/* marquee */}
    <div className="overflow-hidden border-y border-line py-4" aria-hidden="true">
      <div className="marquee gap-0">{[0, 1].map(k => <span key={k} className="flex shrink-0 items-center gap-8 pr-8 font-serif text-xl italic text-paper/50 md:text-2xl">{['Software', 'Cloud', 'Servers', 'Email', 'AI Systems', 'Digital Products', 'Interactive Technology'].map(w => <span key={w} className="flex items-center gap-8">{w}<span className="h-1.5 w-1.5 rounded-full bg-ember" /></span>)}</span>)}</div>
    </div>

    {/* 02 — INTRODUCTION */}
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
      <Chapter n="I" label="The Company" />
      <Reveal delay={80}><h2 className="mt-10 max-w-5xl font-serif text-3xl font-light leading-snug md:text-5xl lg:text-[3.4rem]">
        We don’t wait for the future to arrive to build for it. We build it — <em className="text-ember">system by system</em>, product by product — before it is needed. That’s not a shortcut. That’s a new craft.
      </h2></Reveal>
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {PROCESS.map((p, i) => <Reveal key={p.n} delay={i * 80} className={i === 2 ? 'md:col-span-1' : ''}>
          <div className="border-t border-line pt-6"><p className="font-serif text-lg italic text-ember">{p.n} — {p.t}</p><p className="mt-3 text-sm leading-relaxed text-paper/65">{p.d}</p></div>
        </Reveal>)}
      </div>
      <Reveal delay={120}><p className="mt-14 max-w-3xl text-base leading-relaxed text-paper/70 md:text-lg">
        ITURI TECH works across software development, digital infrastructure, cloud services, email systems and intelligent technologies. Not as separate offerings — as one ecosystem, where the software we write runs on infrastructure we operate, and every layer makes the others stronger. <Link to="/about" className="link-line text-paper underline-offset-4">More about the company →</Link>
      </p></Reveal>
    </section>

    {/* 03 — ECOSYSTEM (alternating editorial, not card grids) */}
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-32"><Chapter n="II" label="Our Ecosystem" />
        <Reveal delay={80}><h2 className="mb-4 mt-10 font-serif text-4xl font-light md:text-6xl">One ecosystem, <em className="text-ember">eight territories.</em></h2></Reveal>
        <Reveal delay={140}><p className="max-w-2xl text-paper/65">Every territory connects to the others. This is how a technology company — not a single product — is built.</p></Reveal>
      </div>
      {ECOSYSTEM.map((e, i) => {
        const Icon = ICONS[i]
        const flip = i % 2 === 1
        return (
          <article key={e.name} className="mx-auto grid max-w-[1600px] items-center gap-8 px-5 py-14 md:grid-cols-12 md:px-10 md:py-20">
            <div className={`reveal-img overflow-hidden md:col-span-7 ${flip ? 'md:order-2' : ''}`}>
              <Link to={`/services/${e.slug}`}><img src={e.image} alt={e.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 hover:scale-[1.03]" /></Link>
            </div>
            <div className={`md:col-span-5 ${flip ? 'md:order-1 md:pr-10' : 'md:pl-10'}`}>
              <Reveal><p className="flex items-center gap-3 text-ember"><Icon size={20} /><span className="font-serif italic">{String(i + 1).padStart(2, '0')}</span></p></Reveal>
              <Reveal delay={70}><h3 className="mt-4 font-serif text-3xl font-light leading-tight md:text-4xl">{e.name}</h3></Reveal>
              <Reveal delay={140}><p className="mt-4 leading-relaxed text-paper/65">{e.desc}</p></Reveal>
              <Reveal delay={200}><Link to={`/services/${e.slug}`} className="link-line mt-6 inline-flex items-center gap-2 text-[.7rem] uppercase tracking-[.25em] text-paper">Explore <ArrowUpRight size={14} /></Link></Reveal>
            </div>
          </article>
        )
      })}
    </section>

    {/* 04 — FEATURED PRODUCTS */}
    <section className="border-t border-line bg-coal">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
        <Chapter n="III" label="Featured Products" />
        <Reveal delay={80}><h2 className="mt-10 font-serif text-4xl font-light md:text-6xl">Born <em className="text-ember">here.</em></h2></Reveal>
        <Reveal delay={140}><p className="mt-4 max-w-2xl text-paper/65">Actual products in active development at ITURI TECH — shown honestly, with their real status. Nothing here is presented as launched before it is.</p></Reveal>
        <div className="mt-14 border-t border-line">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 40}>
              <Link to={`/products/${p.slug}`} className="row-hover group grid items-center gap-3 border-b border-line px-2 py-7 md:grid-cols-12 md:px-4">
                <span className="font-serif italic text-paper/40 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex items-center gap-4 md:col-span-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current font-serif text-lg italic">{p.mark}</span><span className="font-serif text-2xl font-light md:text-3xl">{p.name}</span></span>
                <span className="row-sub text-sm text-paper/60 md:col-span-4">{p.category} — {p.short.split('—')[0]}</span>
                <span className="md:col-span-2"><span className="rounded-full border border-ember/60 px-3 py-1 text-[.62rem] uppercase tracking-[.18em] text-ember">{p.status}</span></span>
                <ArrowUpRight className="row-arrow justify-self-end text-paper/50" />
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}><p className="mt-8 text-sm text-paper/60">Want your product built with the same standard? <Link to="/contact" className="text-paper underline underline-offset-4 hover:text-ember">Let’s talk →</Link></p></Reveal>
      </div>
    </section>

    {/* 05 — SERVICES */}
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <Chapter n="IV" label="Services — What We Do" />
      <Reveal delay={80}><h2 className="mt-10 max-w-3xl font-serif text-4xl font-light md:text-6xl">Ways we bring <em className="text-ember">systems to life.</em></h2></Reveal>
      <div className="mt-14 border-t border-line">
        {SERVICES.slice(0, 5).map(s => (
          <Reveal key={s.slug}><Link to={`/services/${s.slug}`} className="row-hover group grid gap-2 border-b border-line px-2 py-8 md:grid-cols-12 md:items-baseline md:px-4">
            <span className="font-serif italic text-ember md:col-span-1">{s.index}</span>
            <span className="font-serif text-2xl font-light md:col-span-4 md:text-3xl">{s.name}</span>
            <span className="row-sub text-sm leading-relaxed text-paper/60 md:col-span-6">{s.tag}</span>
            <ArrowUpRight className="row-arrow justify-self-end text-paper/50" />
          </Link></Reveal>
        ))}
      </div>
      <Reveal delay={80}><Link to="/services" className="group mt-10 inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-3.5 text-[.72rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">All Services <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link></Reveal>
    </section>

    {/* 06 — INFRASTRUCTURE & ENGINEERING */}
    <section className="grain relative overflow-hidden border-t border-line">
      <img src="/images/hero-infrastructure.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      <div className="relative mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
        <Chapter n="V" label="Infrastructure & Engineering" />
        <Reveal delay={80}><h2 className="mt-10 max-w-4xl font-serif text-4xl font-light leading-tight md:text-6xl">Engineers first. <em className="text-ember">Infrastructure-native by design.</em></h2></Reveal>
        <Reveal delay={140}><p className="mt-6 max-w-2xl leading-relaxed text-paper/70">Most studios rent their ground. We build on our own — server infrastructure, cloud architecture, email systems, storage, deployment pipelines and API backbones, engineered as one discipline. Private configuration details stay private; the standard of the work does not.</p></Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {PILLARS.map((p, i) => <Reveal key={p.t} delay={i * 90}><div className="border-t border-paper/25 pt-6"><p.icon className="text-ember" size={26} /><h3 className="mt-4 font-serif text-2xl font-light italic">{p.t}</h3><p className="mt-3 text-sm leading-relaxed text-paper/65">{p.d}</p></div></Reveal>)}
        </div>
      </div>
    </section>

    {/* 07 — FOUNDER */}
    <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <Chapter n="VI" label="About the Founder" />
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
        <div className="reveal-img relative lg:col-span-5">
          <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden border border-line bg-coal">
            <Mark className="h-24 w-24 opacity-90" />
            <p className="mt-6 px-8 text-center font-serif text-xl italic text-paper/70">Founder portrait<br />to be placed here</p>
            <p className="mt-3 px-8 text-center text-[.65rem] uppercase tracking-[.25em] text-smoke">Photograph provided by the founder</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Reveal><h2 className="font-serif text-4xl font-light md:text-5xl">{FOUNDER.name}</h2></Reveal>
          <Reveal delay={70}><p className="eyebrow mt-4 !text-ember">{FOUNDER.role}</p></Reveal>
          <Reveal delay={140}><p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/75">{FOUNDER.bio}</p></Reveal>
          <Reveal delay={200}><blockquote className="mt-8 border-l-2 border-ember pl-6 font-serif text-2xl font-light italic leading-snug text-paper/90">“{FOUNDER.quote}”</blockquote></Reveal>
          <Reveal delay={260}><div className="mt-8 flex flex-wrap gap-2">{FOUNDER.interests.map(t => <span key={t} className="rounded-full border border-line px-4 py-2 text-[.65rem] uppercase tracking-[.18em] text-paper/70">{t}</span>)}</div></Reveal>
          <Reveal delay={320}><p className="mt-8 text-sm text-paper/60">Selected work: {PRODUCTS.slice(0, 4).map(p => p.name).join(' · ')}</p>
            <div className="mt-4 flex gap-3">{SITE.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="link-line text-[.7rem] uppercase tracking-[.2em] text-paper/75">{s.label}</a>)}</div></Reveal>
        </div>
      </div>
    </section>

    {/* 08 — VISION */}
    <section className="grain relative overflow-hidden border-t border-line">
      <img src="/images/vision-horizon.jpg" alt="ITURI TECH vision — horizon of connected systems" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/55" />
      <div className="relative mx-auto max-w-[1600px] px-5 py-32 md:px-10 md:py-48">
        <Chapter n="VII" label="Our Vision" />
        <Reveal delay={80}><h2 className="mt-10 max-w-4xl font-serif font-light leading-[1.05]" style={{ fontSize: 'clamp(2.4rem,6vw,5rem)' }}>Accessible, reliable, useful technology — <em className="text-ember">built to outlast trends.</em></h2></Reveal>
        <Reveal delay={160}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80">ITURI TECH is building toward a future where powerful digital infrastructure is not reserved for the largest companies — where a founder, a school, or a community can stand on the same quality of ground. Software, cloud, email and AI, connected as one ecosystem.</p></Reveal>
      </div>
    </section>

    {/* 09 — CONTACT CTA */}
    <CTASection />
  </main>)
}
