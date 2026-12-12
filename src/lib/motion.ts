// Central motion architecture — GSAP + ScrollTrigger + Lenis, single system.
// Everything respects prefers-reduced-motion and cleans up properly.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isCoarse = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

let lenis: Lenis | null = null
export function getLenis() { return lenis }

export function initSmoothScroll() {
  if (prefersReduced() || lenis) return lenis
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  const onLoad = () => ScrollTrigger.refresh()
  window.addEventListener('load', onLoad)
  return lenis
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo({ top: 0 })
}

export { gsap, ScrollTrigger }
