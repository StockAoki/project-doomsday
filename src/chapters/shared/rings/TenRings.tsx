import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { makeGlow, useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { webglAvailable } from '../loki/webgl'
import { RING_COUNT, ringColor, ringTarget, type RingsCtl } from './ringsModel'

/* ═══════════════════════════════════════════════════════════════
   TenRings · los diez anillos en Three.js (reutilizable).
   Anillos metálicos con rotación individual, órbita, formaciones
   (reposo, órbita, defensiva, ofensiva), ondas de energía y luz que
   pasa del azul al dorado. Arrastrar = girar la vista.
   · Renderer propio con DPR ≤ 1.25; se pausa fuera de vista, con la
     tecla P o con la pestaña oculta; libera todo al desmontar.
   · Alternativa Canvas 2D si WebGL no está disponible.
   Diseño propio de la presentación (no es el modelo de la película).
   ═══════════════════════════════════════════════════════════════ */

function glowTexture() {
  const c = makeGlow('255,255,255', 128, 0.9)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function bearerTexture() {
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 256
  const g = c.getContext('2d')!
  g.fillStyle = 'rgba(200,215,235,0.9)'
  g.beginPath()
  g.arc(64, 40, 22, 0, Math.PI * 2)
  g.fill()
  g.beginPath()
  g.moveTo(24, 80)
  g.quadraticCurveTo(64, 62, 104, 80)
  g.lineTo(114, 170)
  g.lineTo(98, 172)
  g.lineTo(92, 120)
  g.lineTo(88, 250)
  g.lineTo(70, 250)
  g.lineTo(64, 170)
  g.lineTo(58, 250)
  g.lineTo(40, 250)
  g.lineTo(36, 120)
  g.lineTo(30, 172)
  g.lineTo(14, 170)
  g.closePath()
  g.fill()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function TenRings({ ctl, className = '', bearer = true }: { ctl: RingsCtl; className?: string; bearer?: boolean }) {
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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0.6, 8)
    camera.lookAt(0, 0, 0)
    const disposables: { dispose(): void }[] = []
    const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)
    const world = new THREE.Group()
    scene.add(world)

    scene.add(new THREE.AmbientLight(0xffffff, 0.45))
    scene.add(new THREE.HemisphereLight(0xcfe4ff, 0x1a0e04, 0.9))
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 4, 6)
    scene.add(key)
    const core = new THREE.PointLight(0x58b6ff, 8, 10)
    core.position.set(0, 0, 1.5)
    scene.add(core)

    const geo = track(new THREE.TorusGeometry(0.42, 0.075, 18, 56))
    const glowTex = track(glowTexture())
    const color = new THREE.Color()
    const rings = Array.from({ length: RING_COUNT }, (_, i) => {
      const mat = track(new THREE.MeshStandardMaterial({ color: 0xa8b2c0, metalness: 0.9, roughness: 0.26, emissive: 0x58b6ff, emissiveIntensity: 0.35 }))
      const mesh = new THREE.Mesh(geo, mat)
      const gMat = track(new THREE.SpriteMaterial({ map: glowTex, color: 0x58b6ff, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }))
      const glow = new THREE.Sprite(gMat)
      glow.scale.setScalar(1.7)
      mesh.add(glow)
      const t0 = ringTarget(i, ctl.mode, 0, ctl.orbit)
      mesh.position.set(...t0.pos)
      world.add(mesh)
      return { mesh, mat, gMat, speed: 0.8 + ((i * 37) % 10) / 10, phase: i * 0.7 }
    })

    // Silueta del portador
    const bTex = track(bearerTexture())
    const bMat = track(new THREE.SpriteMaterial({ map: bTex, transparent: true, opacity: 0.22, depthWrite: false }))
    const person = new THREE.Sprite(bMat)
    person.scale.set(1.6, 3.2, 1)
    person.position.set(0, -0.1, -0.2)
    person.visible = bearer
    world.add(person)

    // Ondas de energía (reserva de 3)
    const waveGeo = track(new THREE.RingGeometry(0.92, 1, 96))
    const waves = Array.from({ length: 3 }, () => {
      const m = track(new THREE.MeshBasicMaterial({ color: 0x58b6ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }))
      const w = new THREE.Mesh(waveGeo, m)
      w.position.z = 0.8
      world.add(w)
      return { w, m, t: -1 }
    })
    let lastPulse = ctl.pulse
    let nextWave = 0

    const resize = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()
    let visible = true
    const io = new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true))
    io.observe(host)

    // Arrastrar para girar la vista
    let drag: { x: number; y: number } | null = null
    let yaw = 0
    let pitch = 0
    const onDown = (e: PointerEvent) => (drag = { x: e.clientX, y: e.clientY })
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      yaw += (e.clientX - drag.x) * 0.006
      pitch = Math.max(-0.7, Math.min(0.7, pitch + (e.clientY - drag.y) * 0.004))
      drag = { x: e.clientX, y: e.clientY }
    }
    const onUp = () => (drag = null)
    const el = renderer.domElement
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)

    const q = new THREE.Quaternion()
    const qs = new THREE.Quaternion()
    const e = new THREE.Euler()
    const v = new THREE.Vector3()
    const axis = new THREE.Vector3(1, 0, 0)
    let time = 0
    let bump = 0
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused || !visible || document.hidden) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      if (ctl.pulse !== lastPulse) {
        lastPulse = ctl.pulse
        const wv = waves[nextWave++ % waves.length]
        wv.t = 0
        bump = 1
      }
      bump = Math.max(0, bump - dt * 1.6)
      const [r, g, b] = ringColor(ctl.warm)
      color.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace)
      core.color.copy(color)
      core.intensity = 6 + bump * 30
      const k = Math.min(1, dt * 4)
      rings.forEach((ring, i) => {
        const tg = ringTarget(i, ctl.mode, time, ctl.orbit && !reduced)
        v.set(...tg.pos)
        if (bump > 0) v.multiplyScalar(1 + bump * 0.18)
        ring.mesh.position.lerp(v, k)
        e.set(...tg.rot)
        q.setFromEuler(e)
        if (ctl.spin && !reduced) q.multiply(qs.setFromAxisAngle(axis, time * ring.speed * 2.2 + ring.phase))
        ring.mesh.quaternion.slerp(q, Math.min(1, dt * 5))
        ring.mesh.scale.setScalar(Math.max(0.001, ctl.power))
        ring.mat.emissive.copy(color)
        ring.mat.emissiveIntensity = 0.3 + bump * 1.4 + Math.sin(time * 2 + i) * 0.05
        ring.gMat.color.copy(color)
        ring.gMat.opacity = (0.4 + bump * 0.5) * ctl.power
      })
      waves.forEach((wv) => {
        if (wv.t < 0) return
        wv.t += dt
        const p = wv.t / 1.3
        wv.w.scale.setScalar(0.8 + p * 6)
        wv.m.color.copy(color)
        wv.m.opacity = Math.max(0, 0.75 * (1 - p))
        if (p >= 1) {
          wv.t = -1
          wv.m.opacity = 0
        }
      })
      if (!drag && !reduced) yaw += dt * 0.05 * (ctl.mode === 'offense' ? 0 : 1) - (ctl.mode === 'offense' ? yaw * dt * 2 : 0)
      world.rotation.set(pitch, yaw, 0)
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [ctl, failed, bearer])

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      {failed ? <RingsCanvas ctl={ctl} /> : <div ref={hostRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />}
      {failed && <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Vista 2D (WebGL no disponible)</p>}
    </div>
  )
}

/** Alternativa 2D: mismas formaciones proyectadas en Canvas. */
function RingsCanvas({ ctl }: { ctl: RingsCtl }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const state = useRef({ pos: Array.from({ length: RING_COUNT }, () => [0, 0, 0]), pulse: ctl.pulse, wave: -1 })
  useCanvasLoop(ref, (ctx, w, h, dt, time) => {
    const s = state.current
    ctx.clearRect(0, 0, w, h)
    const [r, g, b] = ringColor(ctl.warm)
    if (ctl.pulse !== s.pulse) {
      s.pulse = ctl.pulse
      s.wave = 0
    }
    const scale = Math.min(w, h) * 0.17
    const cx = w / 2
    const cy = h / 2
    if (s.wave >= 0) {
      s.wave += dt / 1.3
      ctx.strokeStyle = `rgba(${r},${g},${b},${Math.max(0, 0.7 * (1 - s.wave))})`
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(cx, cy, scale * (0.8 + s.wave * 5), 0, Math.PI * 2)
      ctx.stroke()
      if (s.wave >= 1) s.wave = -1
    }
    for (let i = 0; i < RING_COUNT; i++) {
      const tg = ringTarget(i, ctl.mode, time, ctl.orbit)
      const p = s.pos[i]
      for (let k = 0; k < 3; k++) p[k] += (tg.pos[k] - p[k]) * Math.min(1, dt * 4)
      const x = cx + p[0] * scale
      const y = cy - p[1] * scale
      const flat = ctl.spin ? Math.abs(Math.sin(time * 1.5 + i)) * 0.6 + 0.2 : 0.35
      ctx.globalAlpha = ctl.power
      ctx.strokeStyle = `rgb(${r},${g},${b})`
      ctx.shadowColor = `rgb(${r},${g},${b})`
      ctx.shadowBlur = 14
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.ellipse(x, y, scale * 0.42, scale * 0.42 * flat, tg.rot[2], 0, Math.PI * 2)
      ctx.stroke()
      ctx.shadowBlur = 0
      ctx.globalAlpha = 1
    }
  })
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />
}
