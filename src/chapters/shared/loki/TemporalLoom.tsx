import { gsap } from 'gsap'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { webglAvailable } from './webgl'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import type { LoomCtl } from './loomModel'

/* ═══════════════════════════════════════════════════════════════
   TemporalLoom · el Telar Temporal en Three.js (reutilizable).
   Tecnología FICTICIA de la serie Loki: entra "tiempo bruto" por la
   base, se procesa en la columna central y salen líneas temporales
   por arriba. Lee un LoomCtl mutable (carga, hilos, modo, colapso).
   · DPR ≤ 1.25, sin post-procesado, libera recursos al desmontar.
   · No renderiza cuando no está visible ni con la pausa (P).
   · Si WebGL falla, muestra `fallback` (o un esquema SVG).
   ═══════════════════════════════════════════════════════════════ */

const N_THREADS = 160
const SEG = 28

const COL = {
  amber: new THREE.Color('#FFB43A'),
  red: new THREE.Color('#E5482E'),
  gray: new THREE.Color('#5a5a62'),
  green: new THREE.Color('#5BE38A'),
  gold: new THREE.Color('#F2C14E'),
}

const CORE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`
const CORE_FRAG = /* glsl */ `
  uniform float uTime; uniform vec3 uColor; uniform float uPower;
  varying vec2 vUv;
  void main() {
    float bands = 0.5 + 0.5 * sin(vUv.y * 40.0 - uTime * 6.0);
    float swirl = 0.5 + 0.5 * sin(vUv.x * 30.0 + vUv.y * 12.0 + uTime * 2.0);
    float a = (0.35 + bands * 0.45 + swirl * 0.2) * uPower;
    gl_FragColor = vec4(uColor * (0.6 + bands * 0.8), a);
  }`

export function LoomFallback({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden>
      <rect width="400" height="300" fill="#120a04" />
      <rect x="150" y="220" width="100" height="24" fill="#3a2412" />
      <rect x="180" y="80" width="40" height="140" fill="#FFB43A" opacity="0.6" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx="200" cy={110 + i * 40} rx={70 - i * 6} ry="10" fill="none" stroke="#FFD48A" strokeWidth="3" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M200 80 Q200 40 ${60 + i * 35} ${20 + (i % 3) * 10}`} stroke="#FFB43A" strokeWidth="2" fill="none" />
      ))}
      <text x="200" y="285" textAnchor="middle" fill="#FFB43A" fontSize="12" className="font-mono">
        TELAR TEMPORAL · VISTA ESQUEMÁTICA
      </text>
    </svg>
  )
}

export function TemporalLoom({ ctl, className = '', fallback }: { ctl: LoomCtl; className?: string; fallback?: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [failed] = useState(() => !webglAvailable())
  useEffect(() => {
    const host = hostRef.current
    if (!host || failed) return
    const reduced = prefersReducedMotion()
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))
    const key = new THREE.DirectionalLight(0xffe0b0, 1.2)
    key.position.set(4, 6, 8)
    scene.add(key)
    const glow = new THREE.PointLight(0xffb43a, 8, 14)
    glow.position.set(0, 1, 0)
    scene.add(glow)

    const disposables: { dispose(): void }[] = []
    const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)

    // Base y estructura industrial
    const metal = track(new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.7, metalness: 0.5, transparent: true }))
    const base = new THREE.Mesh(track(new THREE.CylinderGeometry(2.4, 2.8, 0.6, 48)), metal)
    base.position.y = -2.2
    scene.add(base)
    const armGeo = track(new THREE.BoxGeometry(0.18, 4.6, 0.18))
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const arm = new THREE.Mesh(armGeo, metal)
      arm.position.set(Math.cos(a) * 2.1, 0.2, Math.sin(a) * 2.1)
      scene.add(arm)
    }

    // Columna central de energía
    const coreMat = track(new THREE.ShaderMaterial({ vertexShader: CORE_VERT, fragmentShader: CORE_FRAG, uniforms: { uTime: { value: 0 }, uColor: { value: COL.amber.clone() }, uPower: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }))
    const core = new THREE.Mesh(track(new THREE.CylinderGeometry(0.8, 0.8, 4.4, 40, 1, true)), coreMat)
    core.position.y = 0
    scene.add(core)

    // Anillos giratorios
    const ringMat = track(new THREE.MeshStandardMaterial({ color: 0x8a6a3a, emissive: new THREE.Color('#FF8A00'), emissiveIntensity: 0.6, roughness: 0.4, metalness: 0.8, transparent: true }))
    const rings = [0, 1, 2, 3].map((i) => {
      const r = new THREE.Mesh(track(new THREE.TorusGeometry(1.4 + i * 0.12, 0.06, 8, 72)), ringMat)
      r.position.y = -1.3 + i * 0.9
      r.rotation.x = Math.PI / 2
      scene.add(r)
      return r
    })

    // Entrada: partículas de tiempo bruto que suben en espiral
    const P = reduced ? 220 : 520
    const pPos = new Float32Array(P * 3)
    const pSeed = new Float32Array(P)
    for (let i = 0; i < P; i++) pSeed[i] = Math.random()
    const pGeo = track(new THREE.BufferGeometry())
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat = track(new THREE.PointsMaterial({ color: COL.amber.clone(), size: 0.07, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }))
    scene.add(new THREE.Points(pGeo, pMat))

    // Salida: hilos temporales
    const threadMat = {
      amber: track(new THREE.LineBasicMaterial({ color: COL.amber, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })),
      red: track(new THREE.LineBasicMaterial({ color: COL.red, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })),
      gray: track(new THREE.LineBasicMaterial({ color: COL.gray, transparent: true, opacity: 0.6 })),
      green: track(new THREE.LineBasicMaterial({ color: COL.green, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })),
      gold: track(new THREE.LineBasicMaterial({ color: COL.gold, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })),
    }
    const threads = Array.from({ length: N_THREADS }, (_, i) => {
      const a = i * 2.39996
      const R = 4 + (i % 7) * 0.45
      const h = 1.2 + ((i * 37) % 23) / 10
      const curve = new THREE.CubicBezierCurve3(new THREE.Vector3(0, 2.2, 0), new THREE.Vector3(0, 3.6, 0), new THREE.Vector3(Math.cos(a) * R * 0.5, 3.4 + h, Math.sin(a) * R * 0.5), new THREE.Vector3(Math.cos(a) * R, 2 + h, Math.sin(a) * R))
      const geo = track(new THREE.BufferGeometry().setFromPoints(curve.getPoints(SEG)))
      geo.setDrawRange(0, 0)
      const line = new THREE.Line(geo, threadMat.amber)
      scene.add(line)
      return { line, geo, g: 0, sacred: i === 0 }
    })

    // Resplandor del colapso
    const flashMat = track(new THREE.MeshBasicMaterial({ color: 0xffd0a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }))
    const flash = new THREE.Mesh(track(new THREE.SphereGeometry(1, 24, 16)), flashMat)
    scene.add(flash)

    const resize = () => {
      const w = host.clientWidth || 1
      const hh = host.clientHeight || 1
      renderer.setSize(w, hh, false)
      camera.aspect = w / hh
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    let visible = true
    const io = new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true))
    io.observe(host)

    let time = 0
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused || !visible || document.hidden) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      const load = ctl.load
      const over = Math.max(0, load - 1)
      const mode = ctl.mode
      const burst = ctl.burst
      // Color de la columna según carga y modo
      const target = mode === 'green' ? COL.green : mode === 'dying' ? COL.gray : load > 0.75 || mode === 'failsafe' ? COL.red : COL.amber
      coreMat.uniforms.uColor.value.lerp(target, Math.min(1, dt * 3))
      coreMat.uniforms.uTime.value = time
      coreMat.uniforms.uPower.value = (mode === 'dying' ? 0.25 : 1) * (1 - burst)
      ringMat.emissive.lerp(target, Math.min(1, dt * 3))
      glow.color.lerp(target, Math.min(1, dt * 3))
      glow.intensity = (6 + Math.min(load, 2) * 6) * (mode === 'dying' ? 0.2 : 1)
      const jitter = reduced ? 0 : over * 0.04 + burst * 0.05
      rings.forEach((r, i) => {
        r.rotation.z += dt * ctl.spin * (0.4 + i * 0.25) * (i % 2 ? -1 : 1) * (1 + Math.min(load, 2))
        r.position.x = (Math.random() - 0.5) * jitter
        r.scale.setScalar(1 + burst * (0.6 + i * 0.25))
        r.position.y = -1.3 + i * 0.9 + burst * (i - 1.5) * 0.8
      })
      ringMat.opacity = 1 - burst
      metal.opacity = 1 - burst * 0.9
      rings.forEach((r) => (r.visible = burst < 0.99))
      // Partículas de entrada
      const speed = mode === 'dying' ? 0.1 : 0.25 + Math.min(load, 2) * 0.25
      for (let i = 0; i < P; i++) {
        const s = pSeed[i]
        const k = (s + time * speed * (0.5 + s)) % 1
        const ang = s * 40 + k * 8
        const rad = 2.4 * (1 - k) + 0.3
        pPos[i * 3] = Math.cos(ang) * rad
        pPos[i * 3 + 1] = -2.6 + k * 4.6
        pPos[i * 3 + 2] = Math.sin(ang) * rad
      }
      pGeo.attributes.position.needsUpdate = true
      pMat.color.lerp(target, Math.min(1, dt * 3))
      pMat.opacity = 0.85 * (1 - burst)
      // Hilos
      const want = Math.min(N_THREADS, Math.round(ctl.threads))
      const mat = mode === 'green' ? threadMat.green : mode === 'dying' ? threadMat.gray : mode === 'failsafe' ? threadMat.red : load > 1 ? threadMat.red : threadMat.amber
      threads.forEach((t, i) => {
        let goal = i < want ? 1 : 0
        if (mode === 'failsafe' && !t.sacred) goal = 0
        t.g += (goal - t.g) * Math.min(1, dt * (goal ? 1.6 : 2.4))
        t.geo.setDrawRange(0, Math.round(t.g * (SEG + 1)))
        t.line.material = mode === 'failsafe' && t.sacred ? threadMat.gold : mat
        t.line.visible = t.g > 0.01
      })
      flash.scale.setScalar(0.5 + burst * 6)
      flashMat.opacity = burst > 0 ? Math.sin(burst * Math.PI) * 0.6 : 0
      camera.position.set(Math.sin(time * 0.08) * 2.4 + (Math.random() - 0.5) * jitter, 2.6, 16)
      camera.lookAt(0, 1.9, 0)
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      io.disconnect()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [ctl, failed])
  if (failed) return <div className={className}>{fallback ?? <LoomFallback className="h-full w-full" />}</div>
  return <div ref={hostRef} className={className} />
}
