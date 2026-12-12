import { useEffect, useRef } from 'react'
import { prefersReduced, isCoarse } from '../lib/motion'

/**
 * Hero WebGL environment — original Three.js scene: a networked digital core.
 * Nodes + connecting lines + particle field, pointer parallax, scroll dolly.
 * Lazy-loaded (three is imported dynamically), adaptive quality, full disposal,
 * pauses off-screen, silently absent when WebGL/reduced-motion is unavailable.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (prefersReduced()) return
    let disposed = false
    let cleanup = () => {}
    ;(async () => {
      const THREE = await import('three').catch(() => null)
      const canvas = ref.current
      if (!THREE || !canvas || disposed) return
      let renderer: import('three').WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: !isCoarse(), alpha: true, powerPreference: 'high-performance' })
      } catch { return } // WebGL unavailable → CSS/image fallback stays visible

      const mobile = window.innerWidth < 768
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2))
      renderer.setSize(window.innerWidth, window.innerHeight)

      const scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0x0a0a09, 0.055)
      const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100)
      camera.position.set(0, 0, 9)

      const group = new THREE.Group()
      scene.add(group)
      const EMBER = 0xff5a26, CREAM = 0xf2ecdf

      // Core — wireframe icosahedron "engine"
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.6, 1),
        new THREE.MeshBasicMaterial({ color: EMBER, wireframe: true, transparent: true, opacity: 0.55 })
      )
      group.add(core)
      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.85, 0),
        new THREE.MeshBasicMaterial({ color: CREAM, wireframe: true, transparent: true, opacity: 0.35 })
      )
      group.add(inner)

      // Network nodes distributed on shells + proximity lines
      const NODE_COUNT = mobile ? 90 : 190
      const positions = new Float32Array(NODE_COUNT * 3)
      const pts: import('three').Vector3[] = []
      for (let i = 0; i < NODE_COUNT; i++) {
        const r = 2.6 + Math.random() * 3.6
        const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1)
        const v = new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.72, r * Math.cos(ph))
        pts.push(v); positions.set([v.x, v.y, v.z], i * 3)
      }
      const nodeGeo = new THREE.BufferGeometry()
      nodeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const nodes = new THREE.Points(nodeGeo, new THREE.PointsMaterial({ color: CREAM, size: 0.045, transparent: true, opacity: 0.85 }))
      group.add(nodes)

      const linePos: number[] = []
      for (let i = 0; i < NODE_COUNT; i++) for (let j = i + 1; j < NODE_COUNT; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.55) linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
      }
      const lineGeo = new THREE.BufferGeometry()
      lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePos), 3))
      const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: EMBER, transparent: true, opacity: 0.16 }))
      group.add(lines)

      // Ambient particle dust
      const DUST = mobile ? 350 : 900
      const dustPos = new Float32Array(DUST * 3)
      for (let i = 0; i < DUST * 3; i++) dustPos[i] = (Math.random() - 0.5) * 22
      const dustGeo = new THREE.BufferGeometry()
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: CREAM, size: 0.02, transparent: true, opacity: 0.4 }))
      scene.add(dust)

      group.position.x = mobile ? 0 : 2.4

      let mx = 0, my = 0, tx = 0, ty = 0, raf = 0, running = true
      const onPointer = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2 }
      window.addEventListener('pointermove', onPointer, { passive: true })
      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', onResize)
      const io = new IntersectionObserver(([e]) => { running = e.isIntersecting }, { threshold: 0 })
      io.observe(canvas)

      const clock = new THREE.Clock()
      const animate = () => {
        raf = requestAnimationFrame(animate)
        if (!running || document.hidden) return
        const t = clock.getElapsedTime()
        mx += (tx - mx) * 0.04; my += (ty - my) * 0.04
        core.rotation.y = t * 0.12; core.rotation.x = t * 0.05
        inner.rotation.y = -t * 0.2
        group.rotation.y = t * 0.03 + mx * 0.25
        group.rotation.x = my * 0.18
        nodes.rotation.y = t * 0.015; lines.rotation.y = t * 0.015
        dust.rotation.y = t * 0.008
        const p = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1) // scroll dolly + fade
        camera.position.z = 9 + p * 3.2
        camera.position.y = -p * 1.4
        group.position.y = p * 1.8
        canvas.style.opacity = String(1 - p * 0.9)
        renderer.render(scene, camera)
      }
      animate()

      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect()
        window.removeEventListener('pointermove', onPointer); window.removeEventListener('resize', onResize)
        scene.traverse(o => {
          const m = o as import('three').Mesh
          if (m.geometry) m.geometry.dispose()
          const mat = m.material as import('three').Material | import('three').Material[] | undefined
          if (Array.isArray(mat)) mat.forEach(x => x.dispose()); else if (mat) mat.dispose()
        })
        renderer.dispose()
      }
      if (disposed) cleanup()
    })()
    return () => { disposed = true; cleanup() }
  }, [])

  if (prefersReduced()) return null
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}
