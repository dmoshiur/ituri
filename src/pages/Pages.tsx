import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Lock, MailOpen, Trash2, RefreshCw, MessageCircle } from 'lucide-react'
import { Reveal, Chapter, PageHero, CTASection, useReveal } from '../components/ui'
import { PRODUCTS, SERVICES, ECOSYSTEM, FOUNDER, POSTS, SITE } from '../data/content'
import { fetchMessages, mutateMessage, submitMessage, type MessageItem } from '../lib/messages'

export function About() {
  useReveal()
  return (<main>
    <PageHero eyebrow="About — ITURI TECH" image="/images/engineering.jpg" title={<>Born from code. <em className="text-ember">Built for what’s next.</em></>} sub="ITURI TECH began with a simple conviction: the best version of a digital product usually dies in someone’s head — too expensive to host, too fragmented to build, too dependent on rented ground. We exist to close that gap." />
    <section className="mx-auto max-w-[1600px] px-5 py-20 md:px-10">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal><p className="text-lg leading-relaxed text-paper/75">ITURI TECH is an independent technology company providing digital products, software, infrastructure, hosting, cloud services and technology solutions. We work across the full stack of the modern internet — from the interface a person touches, to the server that answers, to the email that arrives, to the intelligence that assists.</p></Reveal>
        <Reveal delay={100}><p className="text-lg leading-relaxed text-paper/75">The name is the commitment: <em className="font-serif italic text-paper">technology beyond boundaries</em> — across software and infrastructure, across products and services, across what exists today and what we are building for tomorrow.</p></Reveal>
      </div>
      <div id="vision" className="mt-20 border-t border-line pt-14">
        <Chapter n="—" label="Our Vision" />
        <Reveal delay={80}><h2 className="mt-8 max-w-4xl font-serif text-4xl font-light leading-tight md:text-5xl">To make serious digital infrastructure <em className="text-ember">accessible</em> — reliable, useful technology that founders, institutions and communities can build their futures on.</h2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[['Software with a spine', 'Products engineered properly — architecture, data and craft — not assembled from shortcuts.'], ['Infrastructure we stand on', 'Hosting, cloud, storage and email operated as our own discipline, so our software has honest ground.'], ['Intelligence that helps', 'AI integrated where it earns its place — assisting people, not replacing judgment.']].map(([t, d], i) => <Reveal key={t} delay={i * 80}><div className="border-t border-line pt-6"><h3 className="font-serif text-2xl font-light italic">{t}</h3><p className="mt-3 text-sm leading-relaxed text-paper/65">{d}</p></div></Reveal>)}
        </div>
      </div>
      <div className="mt-20 grid items-center gap-12 border-t border-line pt-14 lg:grid-cols-12">
        <div className="lg:col-span-5"><Reveal>
          <div className="relative mx-auto w-full max-w-[430px]">
            <div className="pointer-events-none absolute -left-3 -top-3 h-full w-full border border-ember/40" aria-hidden="true" />
            <div className="relative overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,.85)]">
              <img src={FOUNDER.portrait} alt={`${FOUNDER.name} — ${FOUNDER.role}`} loading="lazy" className="aspect-[5/4] w-full object-cover object-[center_20%] transition duration-700 hover:scale-[1.04]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                <div><p className="font-serif text-lg italic text-paper">{FOUNDER.name}</p><p className="text-[.58rem] uppercase tracking-[.3em] text-paper/70">{FOUNDER.role}</p></div>
                <span className="bg-ember px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.22em] text-ink">Founder</span>
              </div>
            </div>
          </div></Reveal></div>
        <div className="lg:col-span-7">
          <Chapter n="—" label="The Founder" />
          <Reveal delay={80}><h3 className="mt-6 font-serif text-3xl font-light md:text-4xl">{FOUNDER.name} — <span className="text-paper/60">{FOUNDER.role}</span></h3></Reveal>
          <Reveal delay={140}><p className="mt-5 max-w-2xl leading-relaxed text-paper/70">{FOUNDER.bio}</p></Reveal>
          <Reveal delay={200}><blockquote className="mt-6 border-l-2 border-ember pl-5 font-serif text-xl italic text-paper/90">“{FOUNDER.quote}”</blockquote></Reveal>
        </div>
      </div>
    </section>
    <CTASection />
  </main>)
}

export function Products() {
  useReveal()
  return (<main>
    <PageHero eyebrow="Products — ITURI TECH" image="/images/ai-systems.jpg" title={<>Products, <em className="text-ember">born here.</em></>} sub="Proprietary products in active development at ITURI TECH. Each is shown with its honest status — nothing is presented as launched before it is." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      {PRODUCTS.map((p, i) => (
        <Reveal key={p.slug}><Link to={`/products/${p.slug}`} className="row-hover group grid items-center gap-6 border-t border-line px-2 py-10 md:grid-cols-12 md:px-4">
          <span className="font-serif italic text-paper/40 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-current font-serif text-2xl italic md:col-span-1">{p.mark}</span>
          <span className="md:col-span-6"><span className="font-serif text-3xl font-light md:text-4xl">{p.name}</span><span className="row-sub mt-2 block text-sm leading-relaxed text-paper/60">{p.short}</span></span>
          <span className="md:col-span-3"><span className="block text-[.65rem] uppercase tracking-[.2em] text-smoke">{p.category}</span><span className="mt-2 inline-block rounded-full border border-ember/60 px-3 py-1 text-[.62rem] uppercase tracking-[.18em] text-ember">{p.status}</span></span>
          <ArrowUpRight className="row-arrow justify-self-end" />
        </Link></Reveal>
      ))}
    </section>
    <CTASection />
  </main>)
}

export function ProductDetail() {
  const { slug } = useParams(); useReveal()
  const p = PRODUCTS.find(x => x.slug === slug)
  if (!p) return <NotFound />
  return (<main>
    <PageHero eyebrow={`Product — ${p.category}`} image={p.image} title={<>{p.name}</>} sub={p.short} />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {p.long.map((para, i) => <Reveal key={i} delay={i * 60}><p className="mb-6 text-lg leading-relaxed text-paper/75">{para}</p></Reveal>)}
          <Reveal delay={120}><div className="mt-10 flex items-center gap-4"><span className="rounded-full border border-ember/60 px-4 py-1.5 text-[.65rem] uppercase tracking-[.2em] text-ember">Status: {p.status}</span><span className="text-[.65rem] uppercase tracking-[.2em] text-smoke">{p.category}</span></div></Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal><div className="reveal-img overflow-hidden"><img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover" /></div></Reveal>
          <Reveal delay={100}><p className="eyebrow mt-10">What it includes</p><ul className="mt-5 space-y-0">{p.features.map(f => <li key={f} className="flex items-start gap-3 border-b border-line py-3.5 text-sm text-paper/75"><Check size={16} className="mt-0.5 shrink-0 text-ember" />{f}</li>)}</ul></Reveal>
          <Reveal delay={160}><Link to="/contact" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[.7rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">Ask About {p.name} <ArrowRight size={14} className="transition group-hover:translate-x-1" /></Link></Reveal>
        </div>
      </div>
      <div className="mt-20 border-t border-line pt-10"><p className="eyebrow mb-6">More products</p><div className="flex flex-wrap gap-3">{PRODUCTS.filter(x => x.slug !== slug).map(x => <Link key={x.slug} to={`/products/${x.slug}`} className="rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-ember hover:text-ember">{x.name}</Link>)}</div></div>
    </section>
  </main>)
}

export function Services() {
  useReveal()
  return (<main>
    <PageHero eyebrow="Services — What We Do" image="/images/hero-infrastructure.jpg" title={<>Capabilities, <em className="text-ember">end to end.</em></>} sub="Eight service territories, one standard: it has to be engineered properly, or it doesn’t leave the studio. Discuss a project or request a service below." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10"><div className="border-t border-line">
      {SERVICES.map(s => <Reveal key={s.slug}><Link to={`/services/${s.slug}`} className="row-hover group grid gap-3 border-b border-line px-2 py-9 md:grid-cols-12 md:items-baseline md:px-4">
        <span className="font-serif italic text-ember md:col-span-1">{s.index}</span>
        <span className="md:col-span-4"><span className="font-serif text-2xl font-light md:text-3xl">{s.name}</span></span>
        <span className="row-sub text-sm leading-relaxed text-paper/60 md:col-span-6">{s.short}</span>
        <ArrowUpRight className="row-arrow justify-self-end" /></Link></Reveal>)}
    </div></section>
    <CTASection />
  </main>)
}

export function ServiceDetail() {
  const { slug } = useParams(); useReveal()
  const s = SERVICES.find(x => x.slug === slug)
  if (!s) return <NotFound />
  return (<main>
    <PageHero eyebrow={`Service ${s.index} — ITURI TECH`} image={s.image} title={<>{s.name}</>} sub={s.tag} />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">{s.long.map((para, i) => <Reveal key={i} delay={i * 60}><p className="mb-6 text-lg leading-relaxed text-paper/75">{para}</p></Reveal>)}
          <Reveal delay={100}><p className="mt-8 border-l-2 border-ember pl-6 font-serif text-2xl font-light italic text-paper/90">“{s.closing}”</p></Reveal></div>
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow">What’s included</p><ul className="mt-5">{s.includes.map(f => <li key={f} className="flex items-start gap-3 border-b border-line py-3.5 text-sm text-paper/75"><Check size={16} className="mt-0.5 shrink-0 text-ember" />{f}</li>)}</ul></Reveal>
          <Reveal delay={100}><p className="eyebrow mt-10">Who it’s for</p><p className="mt-4 leading-relaxed text-paper/70">{s.audience}</p></Reveal>
          <Reveal delay={160}><Link to="/contact" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[.7rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">Discuss a Project <ArrowRight size={14} className="transition group-hover:translate-x-1" /></Link></Reveal>
        </div>
      </div>
    </section>
    <CTASection />
  </main>)
}

export function Solutions() {
  useReveal()
  return (<main>
    <PageHero eyebrow="Solutions — ITURI TECH" image="/images/cloud-abstract.jpg" title={<>Problems arrive whole. <em className="text-ember">So do our solutions.</em></>} sub="A solution at ITURI TECH is never a single service — it is software, infrastructure, email and intelligence composed around one real-world problem." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      {[
        ['For founders & startups', 'From idea to running product: application development, hosting, business email and room to grow — one partner across the whole stack.', '/services/software-development'],
        ['For businesses going digital', 'Websites, custom software, cloud storage and managed servers that replace scattered tools with systems you own.', '/services/cloud-storage'],
        ['For institutions & education', 'Education management with ApexityEdu, learning with QURVANTA, and the infrastructure underneath both.', '/products/apexityedu'],
        ['For communities', 'Platforms like BloodOra — technology pointed at urgent, human problems, built with the same engineering standard.', '/products/bloodora'],
        ['For developers', 'APIs, SMTP and transactional email via ITURI MAIL, backend systems and infrastructure that respects your craft.', '/services/email-infrastructure'],
      ].map(([t, d, to], i) => <Reveal key={t}><Link to={to} className="row-hover group grid gap-3 border-t border-line px-2 py-9 md:grid-cols-12 md:items-baseline md:px-4">
        <span className="font-serif italic text-ember md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
        <span className="font-serif text-2xl font-light md:col-span-4 md:text-3xl">{t}</span>
        <span className="row-sub text-sm leading-relaxed text-paper/60 md:col-span-6">{d}</span>
        <ArrowUpRight className="row-arrow justify-self-end" /></Link></Reveal>)}
      <div className="border-t border-line" />
    </section>
    <CTASection />
  </main>)
}

export function Innovation() {
  useReveal()
  return (<main>
    <PageHero eyebrow="Innovation — ITURI TECH" image="/images/ai-systems.jpg" title={<>Every system can be <em className="text-ember">rewritten.</em></>} sub="Innovation here is not a department. It is the discipline of asking, at every layer — software, infrastructure, email, AI — whether the established way is actually the best way." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      <div className="grid gap-10 md:grid-cols-3">
        {[['Agents, not just chat', 'With QORVYNA AI we explore assistants that act: multi-step tasks, tool use, and work completed under human direction.'], ['Local intelligence', 'AI that runs close to the data it serves — exploring local AI infrastructure for privacy, speed and independence.'], ['Owned infrastructure', 'Self-hosted email, private storage and managed servers: innovation measured in independence, not novelty.']].map(([t, d], i) => <Reveal key={t} delay={i * 80}><div className="border-t border-line pt-6"><p className="font-serif text-lg italic text-ember">{String(i + 1).padStart(2, '0')}</p><h3 className="mt-3 font-serif text-2xl font-light">{t}</h3><p className="mt-3 text-sm leading-relaxed text-paper/65">{d}</p></div></Reveal>)}
      </div>
      <Reveal delay={100}><h2 className="mt-20 max-w-4xl font-serif text-3xl font-light leading-snug md:text-5xl">Honest experimentation. <em className="text-ember">Disciplined shipping.</em> We explore emerging technology early — and only present it as a product when it has been built.</h2></Reveal>
      <Reveal delay={160}><div className="reveal-img mt-14 overflow-hidden"><img src="/images/interactive.jpg" alt="Interactive technology research" loading="lazy" className="aspect-[21/9] w-full object-cover" /></div></Reveal>
    </section>
    <CTASection />
  </main>)
}

export function Projects() {
  useReveal()
  return (<main>
    <PageHero eyebrow="Projects — Selected Work" image="/images/interactive.jpg" title={<>Built <em className="text-ember">here.</em></>} sub="The products and platforms under construction at ITURI TECH — each shown with its real development status." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
        {PRODUCTS.map((p, i) => <Reveal key={p.slug} delay={(i % 2) * 80}>
          <Link to={`/products/${p.slug}`} className="group block">
            <div className="reveal-img overflow-hidden"><img src={p.image} alt={p.name} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
            <div className="mt-5 flex items-start justify-between gap-4"><div><p className="text-[.65rem] uppercase tracking-[.2em] text-smoke">{String(i + 1).padStart(2, '0')} · {p.category}</p><h3 className="mt-2 font-serif text-3xl font-light">{p.name}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-paper/60">{p.short}</p></div>
            <span className="shrink-0 rounded-full border border-ember/60 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-ember">{p.status}</span></div>
          </Link></Reveal>)}
      </div>
      <Reveal delay={80}><p className="mt-16 text-paper/60">Want your project on this page? <Link to="/contact" className="text-paper underline underline-offset-4 hover:text-ember">Let’s talk →</Link></p></Reveal>
    </section>
  </main>)
}

export function Contact() {
  useReveal()
  const [sent, setSent] = useState(false); const [err, setErr] = useState(''); const [sending, setSending] = useState(false)
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get('name') || '').trim(), email = String(fd.get('email') || '').trim(), msg = String(fd.get('message') || '').trim()
    if (!name || !msg) return setErr('Please add your name and a message.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr('Please enter a valid email address.')
    setErr(''); setSending(true)
    await submitMessage({ name, email, subject: String(fd.get('subject') || 'General'), message: msg })
    setSending(false); setSent(true)
  }
  const field = 'w-full border border-line bg-coal px-4 py-3.5 text-sm text-paper placeholder:text-smoke transition'
  return (<main>
    <PageHero eyebrow="Contact — ITURI TECH" title={<>Tell us what <em className="text-ember">you’re building.</em></>} sub="A product, a platform, a migration, or just an idea. We reply with next steps and an honest timeline." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow">Business enquiries</p><a href={`mailto:${SITE.email}`} className="link-line mt-4 block font-serif text-2xl italic md:text-3xl">{SITE.email}</a></Reveal>
          <Reveal delay={80}><p className="eyebrow mt-12">Based in</p><p className="mt-4 text-paper/75">{SITE.location}</p></Reveal>
          <Reveal delay={140}><p className="eyebrow mt-12">Follow</p><div className="mt-4 flex flex-wrap gap-2">{SITE.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 text-[.65rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">{s.label}</a>)}</div></Reveal>
          <Reveal delay={200}><p className="mt-12 max-w-sm text-sm leading-relaxed text-paper/55">Messages from the form go straight to our inbox panel — no account or login needed. Prefer email directly? Write to us any time.</p></Reveal>
        </div>
        <div className="lg:col-span-7">
          {sent ? <Reveal><div className="border border-ember/50 bg-coal p-10 text-center"><CheckCircle2 className="mx-auto text-ember" size={40} /><h2 className="mt-5 font-serif text-3xl font-light">Thank you — your mail client should open.</h2><p className="mt-3 text-paper/65">Your message is prepared and addressed to {SITE.email}. Press send there, and we’ll take it from that point.</p><button onClick={() => setSent(false)} className="mt-7 rounded-full border border-paper/40 px-6 py-3 text-[.7rem] uppercase tracking-[.2em] transition hover:border-ember hover:text-ember">Send another</button></div></Reveal>
          : <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
            <Reveal><label className="eyebrow mb-2 block" htmlFor="c-name">Name *</label><input id="c-name" name="name" required placeholder="Your name" className={field} /></Reveal>
            <Reveal delay={60}><label className="eyebrow mb-2 block" htmlFor="c-email">Email *</label><input id="c-email" name="email" type="email" required placeholder="you@company.com" className={field} /></Reveal>
            <Reveal delay={100} className="sm:col-span-2"><label className="eyebrow mb-2 block" htmlFor="c-subject">Subject</label>
              <select id="c-subject" name="subject" className={field} defaultValue="New project"><option>New project</option><option>Service request</option><option>Product enquiry</option><option>Support</option><option>Other</option></select></Reveal>
            <Reveal delay={140} className="sm:col-span-2"><label className="eyebrow mb-2 block" htmlFor="c-msg">Message *</label><textarea id="c-msg" name="message" required rows={7} placeholder="What are you building? Timeline, goals, anything that matters…" className={field} /></Reveal>
            {err && <p role="alert" className="text-sm text-ember sm:col-span-2">{err}</p>}
            <Reveal delay={180} className="sm:col-span-2"><button type="submit" disabled={sending} className="group inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember disabled:opacity-60">{sending ? 'Sending…' : 'Send Message'} <ArrowRight size={15} className="transition group-hover:translate-x-1" /></button></Reveal>
          </form>}
        </div>
      </div>
    </section>
  </main>)
}

export function Blog() {
  useReveal()
  return (<main>
    <PageHero eyebrow="Blog — Notes from ITURI TECH" image="/images/vision-horizon.jpg" title={<>Notes from <em className="text-ember">the build.</em></>} sub="Writing on infrastructure, AI and the craft of building an ecosystem — published as the work happens." />
    <section className="mx-auto max-w-[1600px] px-5 pb-24 md:px-10"><div className="border-t border-line">
      {POSTS.map((p, i) => <Reveal key={p.slug}><article className="group grid gap-3 border-b border-line px-2 py-10 md:grid-cols-12 md:px-4">
        <span className="font-serif italic text-paper/40 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
        <div className="md:col-span-8"><p className="text-[.65rem] uppercase tracking-[.2em] text-smoke">{p.date} · ITURI TECH Journal</p><h2 className="mt-2 font-serif text-2xl font-light leading-snug md:text-3xl">{p.title}</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/60">{p.excerpt}</p></div>
        <span className="self-center justify-self-end rounded-full border border-line px-4 py-2 text-[.62rem] uppercase tracking-[.18em] text-paper/60">Full article soon</span>
      </article></Reveal>)}
    </div>
    <Reveal delay={80}><p className="mt-10 text-sm text-paper/60">Documentation and the status page will live here as products open to the public.</p></Reveal>
    </section>
    <CTASection />
  </main>)
}

export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  useReveal()
  const isP = kind === 'privacy'
  const sections = isP ? [
    ['Information we collect', 'When you contact ITURI TECH through this website, we receive the information you choose to send — typically your name, email address and message. The contact form opens your own email client; this website does not operate a database of form submissions.'],
    ['How we use it', 'Contact information is used only to respond to your enquiry and to provide the services or product information you requested. We do not sell personal information.'],
    ['Cookies', 'This website is designed to work without advertising or cross-site tracking cookies. If analytics are introduced in future, this policy will be updated first.'],
    ['Your choices', 'You may request access to, correction of, or deletion of personal information you have sent us by writing to the contact email below.'],
    ['Contact', `Questions about this policy: ${SITE.email}.`],
  ] : [
    ['Use of this website', 'This website describes the products and services of ITURI TECH. Content is provided for general information and may change as products develop. Products shown as “In Development” are not yet generally available.'],
    ['Engagements', 'Any project, hosting, infrastructure or development engagement is governed by a separate written agreement. Nothing on this website constitutes a binding offer of services.'],
    ['Intellectual property', 'The ITURI TECH name, brand marks and website content belong to ITURI TECH unless otherwise stated, and may not be reproduced without permission. Product names on this site are trademarks of their respective projects.'],
    ['Liability', 'We work to keep information on this website accurate, but make no warranty that it is complete or current at all times.'],
    ['Contact', `Questions about these terms: ${SITE.email}.`],
  ]
  return (<main>
    <PageHero eyebrow={`Legal — ITURI TECH`} title={isP ? <>Privacy <em className="text-ember">Policy.</em></> : <>Terms of <em className="text-ember">Service.</em></>} sub={isP ? 'How ITURI TECH handles information on this website — plainly stated.' : 'The terms that govern use of this website — plainly stated.'} />
    <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
      {sections.map(([t, d], i) => <Reveal key={t} delay={i * 40}><div className="border-t border-line py-8"><h2 className="font-serif text-2xl font-light italic">{t}</h2><p className="mt-3 leading-relaxed text-paper/70">{d}</p></div></Reveal>)}
      <p className="text-sm text-smoke">Last updated: 2026 · <Link to="/privacy" className="underline underline-offset-4">Privacy</Link> · <Link to="/terms" className="underline underline-offset-4">Terms</Link> · Cookie preferences are covered in the Privacy Policy.</p>
    </section>
  </main>)
}

/** Hidden owner inbox — reachable only via /a/admin + the admin code. No public login anywhere. */
export function Admin() {
  const [code, setCode] = useState(() => sessionStorage.getItem('ituri_admin_code') || '')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<MessageItem[]>([])
  const [mode, setMode] = useState<'server' | 'local'>('server')
  const [err, setErr] = useState(''); const [loading, setLoading] = useState(false); const [filter, setFilter] = useState('')
  const load = async (c: string) => {
    setLoading(true)
    const r = await fetchMessages(c)
    setLoading(false)
    if (!r.ok) { setErr(r.error || 'Wrong code.'); sessionStorage.removeItem('ituri_admin_code'); return }
    setErr(''); setCode(c); sessionStorage.setItem('ituri_admin_code', c); setMessages(r.messages); setMode(r.mode)
  }
  useEffect(() => { if (code) load(code) /* eslint-disable-next-line */ }, [])
  const act = async (id: string, action: 'read' | 'delete', read?: boolean) => {
    await mutateMessage(code, id, action, read); load(code)
  }
  const shown = messages.filter(m => (m.name + m.email + m.subject + m.message).toLowerCase().includes(filter.toLowerCase()))
  const unread = messages.filter(m => !m.read).length
  if (!code) return (
    <main className="mx-auto flex min-h-[80vh] w-full max-w-md flex-col justify-center px-5 pt-28">
      <Lock className="text-ember" size={30} />
      <h1 className="mt-5 font-serif text-4xl font-light">Owner <em className="text-ember">Inbox.</em></h1>
      <p className="mt-3 text-sm text-paper/60">This area is not linked anywhere. Enter your admin code to read website messages.</p>
      <form className="mt-8" onSubmit={e => { e.preventDefault(); load(input.trim()) }}>
        <label className="eyebrow mb-2 block" htmlFor="admin-code">Admin code</label>
        <input id="admin-code" type="password" autoComplete="off" value={input} onChange={e => setInput(e.target.value)} className="w-full border border-line bg-coal px-4 py-3.5 text-sm" placeholder="••••••••••" />
        {err && <p role="alert" className="mt-3 text-sm text-ember">{err}</p>}
        <button disabled={loading} className="mt-5 w-full rounded-full bg-paper px-6 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember disabled:opacity-60">{loading ? 'Checking…' : 'Open Inbox'}</button>
      </form>
    </main>
  )
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 pb-24 pt-32 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div><p className="eyebrow">Hidden · Owner only</p><h1 className="mt-3 font-serif text-4xl font-light md:text-5xl">Message <em className="text-ember">Inbox.</em></h1>
          <p className="mt-2 text-sm text-paper/60">{messages.length} message{messages.length === 1 ? '' : 's'} · {unread} unread · {mode === 'server' ? 'Live inbox' : 'This-browser inbox (connect Supabase for all devices)'}</p></div>
        <div className="flex gap-3">
          <button onClick={() => load(code)} className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-2.5 text-[.68rem] uppercase tracking-[.18em] transition hover:border-ember hover:text-ember"><RefreshCw size={13} /> Refresh</button>
          <button onClick={() => { sessionStorage.removeItem('ituri_admin_code'); setCode(''); setMessages([]) }} className="rounded-full border border-paper/30 px-5 py-2.5 text-[.68rem] uppercase tracking-[.18em] transition hover:border-ember hover:text-ember">Lock</button>
        </div>
      </div>
      <input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Search name, email, subject, message…" className="mt-8 w-full border border-line bg-coal px-4 py-3.5 text-sm" aria-label="Search messages" />
      <div className="mt-8 space-y-4">
        {shown.length === 0 && <div className="border border-line bg-coal p-10 text-center text-paper/55">No messages yet. New contact-form submissions will appear here.</div>}
        {shown.map(m => (
          <article key={m.id} className={`border p-6 ${m.read ? 'border-line bg-coal/60' : 'border-ember/50 bg-coal'}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><div className="flex flex-wrap items-center gap-3"><h2 className="font-serif text-2xl font-light">{m.name}</h2>{!m.read && <span className="bg-ember px-2.5 py-0.5 text-[.58rem] font-semibold uppercase tracking-[.2em] text-ink">New</span>}<span className="rounded-full border border-line px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-paper/60">{m.subject}</span></div>
                <p className="mt-1.5 text-sm text-paper/60">{m.email} · {new Date(m.created_at).toLocaleString()}</p></div>
              <div className="flex gap-2">
                <button onClick={() => act(m.id, 'read', !m.read)} title={m.read ? 'Mark unread' : 'Mark read'} className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-ember hover:text-ember"><MailOpen size={16} /></button>
                <button onClick={() => { if (confirm('Delete this message?')) act(m.id, 'delete') }} title="Delete" className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-red-400 hover:text-red-400"><Trash2 size={16} /></button>
              </div>
            </div>
            <p className="mt-4 whitespace-pre-wrap leading-relaxed text-paper/80">{m.message}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + m.subject)}`} className="rounded-full bg-paper px-5 py-2.5 text-[.65rem] font-semibold uppercase tracking-[.18em] text-ink transition hover:bg-ember">Reply by Email</a>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="rounded-full border border-paper/30 px-5 py-2.5 text-[.65rem] uppercase tracking-[.18em] transition hover:border-ember hover:text-ember">WhatsApp</a>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}

export function NotFound() {
  return (<main className="mx-auto flex min-h-[70vh] max-w-[1600px] flex-col items-start justify-center px-5 pt-32 md:px-10">
    <p className="eyebrow">404 — Not found</p>
    <h1 className="mt-6 font-serif text-5xl font-light md:text-7xl">This frame is <em className="text-ember">missing.</em></h1>
    <p className="mt-5 max-w-md text-paper/65">The page you’re looking for hasn’t been built — yet. Head back to the ecosystem.</p>
    <Link to="/" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember">Back Home <ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link>
  </main>)
}
