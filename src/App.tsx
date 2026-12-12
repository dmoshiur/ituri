import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Header, Footer, Loader } from './components/ui'
import { initSmoothScroll, scrollToTop, gsap, ScrollTrigger, prefersReduced } from './lib/motion'
import Home from './pages/Home'
import { About, Products, ProductDetail, Services, ServiceDetail, Solutions, Innovation, Projects, Contact, Blog, Legal, NotFound, Admin } from './pages/Pages'

function ScrollTop() { const { pathname, hash } = useLocation(); useEffect(() => { if (hash) { setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 80) } else scrollToTop(); const t = setTimeout(() => ScrollTrigger.refresh(), 120); return () => clearTimeout(t) }, [pathname, hash]); return null }

function MotionEngine() {
  useEffect(() => {
    initSmoothScroll()
    if (prefersReduced()) return
    const st = gsap.to('#scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } })
    return () => { st.scrollTrigger?.kill(); st.kill() }
  }, [])
  return null
}

export default function App() {
  return (<>
    <MotionEngine />
    <Loader /><ScrollTop /><Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/innovation" element={<Innovation />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/a/admin" element={<Admin />} />
      <Route path="/privacy" element={<Legal kind="privacy" />} />
      <Route path="/terms" element={<Legal kind="terms" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>)
}
