import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Header, Footer, Loader } from './components/ui'
import Home from './pages/Home'
import { About, Products, ProductDetail, Services, ServiceDetail, Solutions, Innovation, Projects, Contact, Blog, Legal, NotFound } from './pages/Pages'

function ScrollTop() { const { pathname, hash } = useLocation(); useEffect(() => { if (hash) { setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 80) } else window.scrollTo({ top: 0 }) }, [pathname, hash]); return null }

export default function App() {
  return (<>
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
      <Route path="/privacy" element={<Legal kind="privacy" />} />
      <Route path="/terms" element={<Legal kind="terms" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>)
}
