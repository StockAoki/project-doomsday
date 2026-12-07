import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { webglAvailable } from './webgl'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { useCanvasLoop } from '../../acto-1/c03/canvasLoop'
import { buildTree, SEG, tipsOf, visibleOf, type TreeBranch, type TreeCtl } from './treeModel'

/* ═══════════════════════════════════════════════════════════════
   MultiverseTree · árbol multiversal en Three.js (reutilizable).
   Tronco de hebras de energía, ramas verdes y doradas, raíces,
   partículas cósmicas, trono central con una silueta de Loki,
   crecimiento progresivo, cámara manual (arrastrar = girar, rueda o
   botones = zoom, restablecer) y marcadores educativos clicables.
   · Alternativa Canvas 2D si WebGL no está disponible.
   · DPR ≤ 1.25, partículas reducidas con movimiento reducido, se
     pausa fuera de pantalla y con la tecla P, libera todo al salir.
   Las posiciones NO representan universos concretos.
   ═══════════════════════════════════════════════════════════════ */

export interface TreeMarker {
  label: string
  text: string
}

export interface MultiverseTreeProps {
  ctl: TreeCtl
  className?: string
  /** Muestra los controles de cámara. */
  interactive?: boolean
  markers?: TreeMarker[]
  selected?: number | null
  onSelect?: (i: number) => void
}

const COLORS = { trunk: '#E8D27A', branch: '#5BE38A', tip: '#B8FFCF', root: '#C8A04A' }
const DANGER = '#FF3A2E'

/** Mezcla dos colores hex (t = 0–1), para la alternativa 2D. */
function mixHex(a: string, b: string, t: number) {
  const pa = Number.parseInt(a.slice(1), 16)
  const pb = Number.parseInt(b.slice(1), 16)
  const ch = (sh: number) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t)
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`
}

function glowTexture(color: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  gr.addColorStop(0, color)
  gr.addColorStop(0.3, `${color}88`)
  gr.addColorStop(1, `${color}00`)
  g.fillStyle = gr
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

function lokiTexture() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 384
  const g = c.getContext('2d')!
  const gr = g.createRadialGradient(128, 200, 10, 128, 200, 180)
  gr.addColorStop(0, 'rgba(91,227,138,0.55)')
  gr.addColorStop(1, 'rgba(91,227,138,0)')
  g.fillStyle = gr
  g.fillRect(0, 0, 256, 384)
  g.fillStyle = '#0a140c'
  g.beginPath()
  g.moveTo(70, 380)
  g.lineTo(84, 170)
  g.quadraticCurveTo(128, 140, 172, 170)
  g.lineTo(186, 380)
  g.closePath()
  g.fill()
  g.beginPath()
  g.arc(128, 128, 30, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#E8C24A'
  g.beginPath()
  g.moveTo(108, 112)
  g.quadraticCurveTo(84, 40, 60, 24)
  g.quadraticCurveTo(92, 60, 116, 104)
  g.closePath()
  g.moveTo(148, 112)
  g.quadraticCurveTo(172, 40, 196, 24)
  g.quadraticCurveTo(164, 60, 140, 104)
  g.closePath()
  g.fill()
  return new THREE.CanvasTexture(c)
}

/* ───────────── Alternativa 2D ───────────── */

function TreeCanvas({ ctl, tree }: { ctl: TreeCtl; tree: TreeBranch[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasLoop(ref, (g, w, h, _dt, time) => {
    g.clearRect(0, 0, w, h)
    const s = (Math.min(w, h) / 14) * (14 / ctl.zoom) * 1.4
    const cx = w / 2
    const cy = h * 0.58
    g.globalCompositeOperation = 'lighter'
    g.lineCap = 'round'
    for (const b of tree) {
      const v = visibleOf(b, ctl.growth)
      if (v <= 0) continue
      const n = Math.max(1, Math.round(v * SEG))
      const ang = time * 0.15
      const base = b.kind === 'trunk' ? COLORS.trunk : b.kind === 'root' ? COLORS.root : b.depth >= 3 ? COLORS.tip : COLORS.branch
      const dg = b.kind === 'branch' ? (ctl.danger ?? 0) : 0
      g.strokeStyle = dg > 0 ? mixHex(base, DANGER, dg) : base
      g.globalAlpha = (b.kind === 'root' ? 0.5 : 0.85) * ctl.glow * (dg > 0 ? 1 - dg * 0.45 * (0.5 + 0.5 * Math.sin(time * 11 + b.id)) : 1)
      g.lineWidth = b.kind === 'trunk' ? 2.4 : Math.max(0.8, 2.4 - b.depth * 0.4)
      g.beginPath()
      for (let i = 0; i <= n; i++) {
        const [x, y, z] = b.pts[i]
        const xr = x * Math.cos(ang) - z * Math.sin(ang)
        if (i === 0) g.moveTo(cx + xr * s, cy - y * s)
        else g.lineTo(cx + xr * s, cy - y * s)
      }
      g.stroke()
    }
    g.globalAlpha = 1
    g.globalCompositeOperation = 'source-over'
  })
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />
}

/* ───────────── Componente principal ───────────── */

export function MultiverseTree({ ctl, className = '', interactive = false, markers = [], selected = null, onSelect }: MultiverseTreeProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [failed] = useState(() => !webglAvailable())
  const [tree] = useState(() => buildTree({ lite: prefersReducedMotion() }))
  const camRef = useRef({ theta: 0.4, phi: 1.32, dist: ctl.zoom, user: false, reset: 0 })
  const selRef = useRef<number | null>(selected)
  const onSelRef = useRef(onSelect)
  useEffect(() => {
    selRef.current = selected
    onSelRef.current = onSelect
  })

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
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200)
    const disposables: { dispose(): void }[] = []
    const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)
    const world = new THREE.Group()
    scene.add(world)

    // Ramas como líneas con crecimiento por drawRange
    const mats = {
      trunk: track(new THREE.LineBasicMaterial({ color: COLORS.trunk, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })),
      branch: track(new THREE.LineBasicMaterial({ color: COLORS.branch, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })),
      tip: track(new THREE.LineBasicMaterial({ color: COLORS.tip, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })),
      root: track(new THREE.LineBasicMaterial({ color: COLORS.root, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending })),
    }
    const lines = tree.map((b) => {
      const geo = track(new THREE.BufferGeometry().setFromPoints(b.pts.map((p) => new THREE.Vector3(...p))))
      geo.setDrawRange(0, 0)
      const line = new THREE.Line(geo, b.kind === 'trunk' ? mats.trunk : b.kind === 'root' ? mats.root : b.depth >= 3 ? mats.tip : mats.branch)
      world.add(line)
      return { b, geo }
    })

    // Puntos de brillo a lo largo de las ramas (aparecen con el crecimiento)
    const glowPos: number[] = []
    const glowT: number[] = []
    const glowC: number[] = []
    tree.forEach((b) => {
      for (let i = 0; i <= SEG; i += reduced ? 8 : 4) {
        glowPos.push(...b.pts[i])
        glowT.push(b.t0 + (i / SEG) * b.dur)
        const c = new THREE.Color(b.kind === 'trunk' ? COLORS.trunk : b.kind === 'root' ? COLORS.root : COLORS.branch)
        glowC.push(c.r, c.g, c.b)
      }
    })
    const gGeo = track(new THREE.BufferGeometry())
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(glowPos, 3))
    gGeo.setAttribute('aT', new THREE.Float32BufferAttribute(glowT, 1))
    gGeo.setAttribute('color', new THREE.Float32BufferAttribute(glowC, 3))
    const gTex = track(glowTexture('#ffffff'))
    const gMat = track(
      new THREE.ShaderMaterial({
        uniforms: { uGrowth: { value: 0 }, uTime: { value: 0 }, uGlow: { value: 1 }, uDanger: { value: 0 }, uTex: { value: gTex }, uPx: { value: dpr } },
        vertexShader: /* glsl */ `
          attribute float aT; attribute vec3 color; uniform float uGrowth; uniform float uTime; uniform float uPx; uniform float uDanger;
          varying float vA; varying vec3 vC;
          void main() {
            vC = mix(color, vec3(1.0, 0.23, 0.18), uDanger * step(-1.6, position.y));
            vA = smoothstep(aT, aT + 0.02, uGrowth) * (0.55 + 0.45 * sin(uTime * 2.0 + position.y * 3.0));
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = 26.0 * uPx / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D uTex; uniform float uGlow; varying float vA; varying vec3 vC;
          void main() { vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA * uGlow); }`,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    world.add(new THREE.Points(gGeo, gMat))

    // Polvo cósmico
    const D = reduced ? 300 : 900
    const dPos = new Float32Array(D * 3)
    for (let i = 0; i < D; i++) {
      const r = 6 + Math.random() * 18
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      dPos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      dPos[i * 3 + 1] = r * Math.cos(ph) * 0.7 + 1
      dPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
    }
    const dGeo = track(new THREE.BufferGeometry())
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))
    const dMat = track(new THREE.PointsMaterial({ color: 0xb8ffcf, size: 0.06, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }))
    const dust = new THREE.Points(dGeo, dMat)
    scene.add(dust)

    // Trono y silueta
    const throne = new THREE.Group()
    throne.position.set(0, -2.1, 0)
    const stone = track(new THREE.MeshStandardMaterial({ color: 0x0c140e, emissive: new THREE.Color('#1a4a2a'), emissiveIntensity: 0.35, roughness: 0.6, metalness: 0.3, transparent: true }))
    const seat = new THREE.Mesh(track(new THREE.CylinderGeometry(0.55, 0.65, 0.12, 32)), stone)
    const back = new THREE.Mesh(track(new THREE.BoxGeometry(0.7, 1.1, 0.06)), stone)
    back.position.set(0, 0.6, -0.32)
    throne.add(seat, back)
    const lTex = track(lokiTexture())
    const lMat = track(new THREE.SpriteMaterial({ map: lTex, transparent: true, depthWrite: false }))
    const loki = new THREE.Sprite(lMat)
    loki.scale.set(1.1, 1.65, 1)
    loki.position.set(0, 0.78, 0.12)
    throne.add(loki)
    world.add(throne)
    scene.add(new THREE.AmbientLight(0xffffff, 0.5))
    const pl = new THREE.PointLight(0x5be38a, 6, 12)
    pl.position.set(0, -1, 1.5)
    scene.add(pl)

    // Marcadores educativos
    const tips = tipsOf(tree, markers.length)
    const ringTex = track(glowTexture('#ffffff'))
    const markerSprites = tips.map((p) => {
      const m = track(new THREE.SpriteMaterial({ map: ringTex, color: 0xffd48a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
      const sp = new THREE.Sprite(m)
      sp.position.set(...p)
      sp.scale.setScalar(0.6)
      world.add(sp)
      return sp
    })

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

    // Interacción: arrastrar para girar, rueda para zoom, clic para seleccionar
    const cam = camRef.current
    let drag: { x: number; y: number; moved: boolean } | null = null
    const ray = new THREE.Raycaster()
    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, moved: false }
    }
    const onMove = (e: PointerEvent) => {
      if (!drag || !interactive) return
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true
      cam.theta -= dx * 0.006
      cam.phi = Math.max(0.5, Math.min(2.2, cam.phi - dy * 0.004))
      cam.user = true
      drag.x = e.clientX
      drag.y = e.clientY
    }
    const onUp = (e: PointerEvent) => {
      if (drag && !drag.moved && markerSprites.length) {
        const b = renderer.domElement.getBoundingClientRect()
        ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1), camera)
        const hit = ray.intersectObjects(markerSprites)[0]
        if (hit) onSelRef.current?.(markerSprites.indexOf(hit.object as THREE.Sprite))
      }
      drag = null
    }
    const onWheel = (e: WheelEvent) => {
      if (!interactive) return
      e.preventDefault()
      cam.dist = Math.max(6, Math.min(42, cam.dist + e.deltaY * 0.01))
      cam.user = true
    }
    const el = renderer.domElement
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('wheel', onWheel, { passive: false })

    const cDanger = new THREE.Color(DANGER)
    let time = 0
    let lastReset = cam.reset
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused || !visible || document.hidden) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      if (cam.reset !== lastReset) lastReset = cam.reset
      if (!cam.user) cam.dist += (ctl.zoom - cam.dist) * Math.min(1, dt * 1.2)
      if (ctl.autoRotate && !reduced && !drag) cam.theta += dt * 0.07
      const target = new THREE.Vector3(0, 2.2, 0)
      camera.position.set(target.x + cam.dist * Math.sin(cam.phi) * Math.sin(cam.theta), target.y + cam.dist * Math.cos(cam.phi), target.z + cam.dist * Math.sin(cam.phi) * Math.cos(cam.theta))
      camera.lookAt(target)
      for (const l of lines) l.geo.setDrawRange(0, Math.round(visibleOf(l.b, ctl.growth) * (SEG + 1)))
      world.rotation.z = Math.sin(time * 0.3) * 0.015
      gMat.uniforms.uGrowth.value = ctl.growth
      gMat.uniforms.uTime.value = time
      gMat.uniforms.uGlow.value = ctl.glow
      const dg = ctl.danger ?? 0
      gMat.uniforms.uDanger.value = dg
      mats.branch.color.set(COLORS.branch).lerp(cDanger, dg)
      mats.tip.color.set(COLORS.tip).lerp(cDanger, dg * 0.85)
      const flick = dg > 0 ? 1 - dg * 0.5 * (0.5 + 0.5 * Math.sin(time * 13)) : 1
      Object.values(mats).forEach((m) => (m.opacity = (m === mats.root ? 0.55 : 0.92) * (0.4 + 0.6 * ctl.glow) * (m === mats.tip || m === mats.branch ? flick : 1)))
      dMat.color.set(0xb8ffcf).lerp(cDanger, dg)
      dust.rotation.y += dt * 0.01
      stone.opacity = ctl.throne
      lMat.opacity = ctl.throne
      throne.visible = ctl.throne > 0.01
      pl.intensity = 2 + ctl.throne * 6
      markerSprites.forEach((s, i) => {
        const on = selRef.current === i
        s.visible = ctl.growth > 0.85
        s.scale.setScalar((on ? 1 : 0.6) * (1 + Math.sin(time * 3 + i) * 0.12))
        ;(s.material as THREE.SpriteMaterial).color.set(on ? 0xffffff : 0xffd48a)
      })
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
      el.removeEventListener('wheel', onWheel)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [ctl, tree, interactive, markers.length, failed])

  const zoomBy = (d: number) => {
    const c = camRef.current
    c.dist = Math.max(6, Math.min(42, c.dist + d))
    c.user = true
    audio.sfx('select')
  }
  const reset = () => {
    const c = camRef.current
    c.theta = 0.4
    c.phi = 1.32
    c.user = false
    c.reset++
    audio.sfx('select')
  }
  const btn = 'border border-[#5BE38A]/50 bg-black/70 px-[0.7cqw] py-[0.5cqh] font-mono text-[0.65cqw] uppercase tracking-[0.15em] text-[#CFF5DA] hover:bg-[#5BE38A]/15'
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      {failed ? <TreeCanvas ctl={ctl} tree={tree} /> : <div ref={hostRef} className={`absolute inset-0 ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`} />}
      {interactive && (
        <div className="absolute bottom-[1.2cqh] right-[1.2cqw] flex gap-[0.4cqw]">
          <button type="button" className={btn} onClick={(e) => (zoomBy(-2), e.currentTarget.blur())}>
            + Acercar
          </button>
          <button type="button" className={btn} onClick={(e) => (zoomBy(2), e.currentTarget.blur())}>
            − Alejar
          </button>
          <button type="button" className={btn} onClick={(e) => (reset(), e.currentTarget.blur())}>
            ⟲ Restablecer cámara
          </button>
        </div>
      )}
      {failed && <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Vista 2D (WebGL no disponible)</p>}
    </div>
  )
}
