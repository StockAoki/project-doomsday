import { gsap } from 'gsap'
import { type MouseEvent, type RefObject, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Corners } from '../../../scenes/kit/Kit'
import { OriginTag } from '../doom/OriginTag'
import { webglAvailable } from '../loki/webgl'
import { DOMAIN_BY_ID, DOMAINS, type Domain, dirOf, domainAtUV, MAP_H, MAP_W, paintMap } from './battleworldModel'

/* ═══════════════════════════════════════════════════════════════
   BattleworldExplorer (reutilizable) · Capítulo 19.
   Planeta Battleworld (Secret Wars, 2015) hecho de fragmentos de
   realidades: dominios diferenciados, fronteras, el Escudo como
   muro (no como dominio) y las Tierras Muertas al otro lado.
   · Vista 3D (Three.js): cámara orbital (arrastrar), zoom (rueda o
     botones), selección de regiones (clic), restablecer cámara,
     etiquetas proyectadas y halo atmosférico. DPR ≤ 1.25, se pausa
     con P, fuera de vista o con la pestaña oculta; libera todo al
     desmontar.
   · Vista SVG: alternativa plana para equipos sin WebGL o con poco
     rendimiento (mismo mapa, mismas regiones).
   · `built`: número de dominios ya formados (construcción progresiva
     por fragmentos, en el orden de DOMAINS).
   Mapa conceptual simplificado: no reproduce el mapa oficial.
   Props: built, selected, onSelect, controls, panel, autoRotate,
   mode, className.
   ═══════════════════════════════════════════════════════════════ */

type Mode = '3d' | 'svg'
interface Cam {
  lon: number
  lat: number
  dist: number
  tLon: number
  tLat: number
  tDist: number
  auto: boolean
}
const HOME = { lon: 0, lat: 14, dist: 3.3 }

const ATMO_VERT = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`
const ATMO_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uAlpha;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
    gl_FragColor = vec4(uColor, f * uAlpha);
  }`

function Planet3D({ built, selected, camRef, onPick, labels }: { built: number; selected: string | null; camRef: RefObject<Cam>; onPick: (d: Domain) => void; labels: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])
  const paint = useRef<{ canvas: HTMLCanvasElement; tex: THREE.CanvasTexture | null }>({ canvas: document.createElement('canvas'), tex: null })
  const pickRef = useRef(onPick)
  const builtRef = useRef(built)
  useEffect(() => {
    pickRef.current = onPick
    builtRef.current = built
  })

  // Repinta la textura cuando cambian los dominios formados o la selección.
  useEffect(() => {
    paintMap(paint.current.canvas, built, selected)
    if (paint.current.tex) paint.current.tex.needsUpdate = true
  }, [built, selected])

  useEffect(() => {
    const el = host.current
    const cam = camRef.current
    if (!el || !cam) return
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
    el.appendChild(renderer.domElement)
    const cv = renderer.domElement
    cv.style.width = '100%'
    cv.style.height = '100%'
    cv.style.touchAction = 'none'
    cv.style.cursor = 'grab'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    scene.add(new THREE.AmbientLight(0xffffff, 0.55))
    const sun = new THREE.DirectionalLight(0xfff4e0, 1.5)
    sun.position.set(3, 2, 4)
    scene.add(sun)

    const disposables: { dispose(): void }[] = []
    const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)

    if (!paint.current.canvas.width || paint.current.canvas.width < MAP_W) paintMap(paint.current.canvas, builtRef.current, null)
    const tex = track(new THREE.CanvasTexture(paint.current.canvas))
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    paint.current.tex = tex
    const paintState = paint.current
    const geo = track(new THREE.SphereGeometry(1, 96, 64))
    const mat = track(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0.05, emissive: new THREE.Color('#F2D9A0'), emissiveMap: tex, emissiveIntensity: 0.22 }))
    const planet = new THREE.Mesh(geo, mat)
    scene.add(planet)
    const atmoGeo = track(new THREE.SphereGeometry(1.12, 64, 40))
    const atmoMat = track(new THREE.ShaderMaterial({ vertexShader: ATMO_VERT, fragmentShader: ATMO_FRAG, uniforms: { uColor: { value: new THREE.Color('#F2D9A0') }, uAlpha: { value: 0.9 } }, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending }))
    scene.add(new THREE.Mesh(atmoGeo, atmoMat))

    // Estrellas y fragmentos flotando alrededor.
    const S = reduced ? 300 : 700
    const sp = new Float32Array(S * 3)
    for (let i = 0; i < S; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 16)
      sp.set([v.x, v.y, v.z], i * 3)
    }
    const starGeo = track(new THREE.BufferGeometry())
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const starMat = track(new THREE.PointsMaterial({ color: 0xe8e0ff, size: 0.05, transparent: true, opacity: 0.75, depthWrite: false }))
    scene.add(new THREE.Points(starGeo, starMat))

    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    // Visible en pantalla (pausa fuera de vista).
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    // Interacción: arrastrar = órbita; rueda = zoom; clic = seleccionar.
    let drag: { x: number; y: number; moved: number } | null = null
    const ray = new THREE.Raycaster()
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, moved: 0 }
      cv.setPointerCapture(e.pointerId)
      cv.style.cursor = 'grabbing'
      cam.auto = false
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      drag.moved += Math.abs(dx) + Math.abs(dy)
      drag.x = e.clientX
      drag.y = e.clientY
      cam.tLon -= dx * 0.35
      cam.tLat = Math.max(-75, Math.min(75, cam.tLat + dy * 0.3))
    }
    const up = (e: PointerEvent) => {
      cv.style.cursor = 'grab'
      if (drag && drag.moved < 6) {
        const r = cv.getBoundingClientRect()
        ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera)
        const hit = ray.intersectObject(planet)[0]
        if (hit?.uv) {
          const d = domainAtUV(hit.uv.x, 1 - hit.uv.y)
          if (DOMAINS.indexOf(d) < builtRef.current) pickRef.current(d)
        }
      }
      drag = null
    }
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      cam.tDist = Math.max(1.9, Math.min(5.2, cam.tDist + e.deltaY * 0.002))
    }
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up)
    cv.addEventListener('wheel', wheel, { passive: false })

    const v = new THREE.Vector3()
    const camDir = new THREE.Vector3()
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused || !visible || document.hidden) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      if (cam.auto && !reduced) cam.tLon -= dt * 4
      const k = 1 - Math.exp(-dt * 4)
      // Ruta más corta en longitud.
      let dl = cam.tLon - cam.lon
      dl = ((((dl + 180) % 360) + 360) % 360) - 180
      cam.lon += dl * k
      cam.lat += (cam.tLat - cam.lat) * k
      cam.dist += (cam.tDist - cam.dist) * k
      const [x, y, z] = dirOf(cam.lon, cam.lat)
      camera.position.set(x * cam.dist, y * cam.dist, z * cam.dist)
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
      // Etiquetas proyectadas (solo dominios formados y en la cara visible).
      camDir.copy(camera.position).normalize()
      const w = el.clientWidth
      const h = el.clientHeight
      DOMAINS.forEach((d, i) => {
        const span = labelRefs.current[i]
        if (!span) return
        const p = dirOf(d.lon, d.lat)
        v.set(p[0], p[1], p[2])
        const facing = v.dot(camDir)
        if (i >= builtRef.current || facing < 0.25) {
          span.style.opacity = '0'
          return
        }
        v.multiplyScalar(1.01).project(camera)
        span.style.opacity = String(Math.min(1, (facing - 0.25) * 3))
        span.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`
      })
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      io.disconnect()
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerup', up)
      cv.removeEventListener('wheel', wheel)
      paintState.tex = null
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      cv.remove()
    }
  }, [camRef])

  return (
    <div className="absolute inset-0">
      <div ref={host} className="absolute inset-0" />
      {labels && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {DOMAINS.map((d, i) => (
            <span
              key={d.id}
              ref={(n) => {
                labelRefs.current[i] = n
              }}
              className="absolute left-0 top-0 whitespace-nowrap font-hud text-[0.72cqw] font-bold uppercase tracking-[0.14em] opacity-0"
              style={{ color: d.id === selected ? '#fff' : d.color, textShadow: '0 0 0.5cqw #000, 0 0 0.2cqw #000' }}
            >
              {d.kind === 'border' ? '▬ ' : '◆ '}
              {d.name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

/** Alternativa SVG: el mismo mapa en proyección plana, con regiones seleccionables. */
function PlanetSvg({ built, selected, onPick }: { built: number; selected: string | null; onPick: (d: Domain) => void }) {
  const src = useMemo(() => paintMap(document.createElement('canvas'), built, selected).toDataURL('image/png'), [built, selected])
  const click = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const d = domainAtUV((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    if (DOMAINS.indexOf(d) < built) onPick(d)
  }
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-[6%_3%] h-[88%] w-[94%] cursor-pointer" onClick={click} role="img" aria-label="Mapa plano de Battleworld">
      <image href={src} width={MAP_W} height={MAP_H} />
      <rect width={MAP_W} height={MAP_H} fill="none" stroke="#F2D9A0" strokeOpacity="0.5" />
      {DOMAINS.map((d, i) =>
        i < built ? (
          <g key={d.id} transform={`translate(${((d.lon + 180) / 360) * MAP_W} ${((90 - d.lat) / 180) * MAP_H})`} pointerEvents="none">
            <circle r="5" fill={d.id === selected ? '#fff' : d.color} stroke="#000" />
            <text y="-10" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff" stroke="#000" strokeWidth="3" paintOrder="stroke" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'Rajdhani, sans-serif' }}>
              {d.name}
            </text>
          </g>
        ) : null,
      )}
    </svg>
  )
}

const KIND_LABEL: Record<Domain['kind'], string> = { capital: 'Capital', domain: 'Dominio', border: 'Estructura fronteriza · no es un dominio', outside: 'Más allá del Escudo' }

export function BattleworldExplorer({
  built = DOMAINS.length,
  selected: selProp,
  onSelect,
  controls = true,
  panel = true,
  autoRotate = true,
  mode: modeProp,
  className = '',
}: {
  built?: number
  selected?: string | null
  onSelect?: (id: string) => void
  controls?: boolean
  panel?: boolean
  autoRotate?: boolean
  mode?: Mode
  className?: string
}) {
  const gl = webglAvailable()
  const [mode, setMode] = useState<Mode>(modeProp ?? (gl ? '3d' : 'svg'))
  const [own, setOwn] = useState<string | null>(null)
  const selected = selProp !== undefined ? selProp : own
  const camRef = useRef<Cam>({ ...HOME, tLon: HOME.lon, tLat: HOME.lat, tDist: HOME.dist, auto: autoRotate })
  const d = selected ? DOMAIN_BY_ID[selected] : null

  const pick = (x: Domain) => {
    setOwn(x.id)
    onSelect?.(x.id)
    audio.sfx('select')
    Object.assign(camRef.current, { auto: false, tLon: x.lon, tLat: Math.max(-60, Math.min(60, x.lat)), tDist: 2.6 })
  }
  const reset = () => {
    Object.assign(camRef.current, { tLon: HOME.lon, tLat: HOME.lat, tDist: HOME.dist, auto: autoRotate })
    setOwn(null)
    audio.sfx('whoosh')
  }
  const zoom = (k: number) => {
    const c = camRef.current
    c.tDist = Math.max(1.9, Math.min(5.2, c.tDist + k))
  }
  const btn = 'border border-[#F2D9A0]/50 bg-black/70 px-[0.7cqw] py-[0.4cqh] font-hud text-[0.7cqw] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#F2D9A0]/20'

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} flex gap-[1.2cqw] ${className}`}>
      <div className="relative min-w-0 flex-[1.7] overflow-hidden border border-[#F2D9A0]/25 bg-[#03030a]/80">
        {mode === '3d' && gl ? <Planet3D built={built} selected={selected} camRef={camRef} onPick={pick} labels /> : <PlanetSvg built={built} selected={selected} onPick={pick} />}
        <span className="pointer-events-none absolute left-[1.5%] top-[2%] font-mono text-[0.55cqw] uppercase tracking-[0.2em] text-white/50">Mapa conceptual simplificado · no reproduce el mapa oficial</span>
        {controls && (
          <div className="absolute bottom-[2.5%] left-[1.5%] flex flex-wrap gap-[0.4cqw]">
            {mode === '3d' && gl && (
              <>
                <button type="button" className={btn} onClick={(e) => (zoom(-0.5), e.currentTarget.blur())} aria-label="Acercar">
                  ＋
                </button>
                <button type="button" className={btn} onClick={(e) => (zoom(0.5), e.currentTarget.blur())} aria-label="Alejar">
                  －
                </button>
              </>
            )}
            <button type="button" className={btn} onClick={(e) => (reset(), e.currentTarget.blur())}>
              ↺ Restablecer
            </button>
            {gl && (
              <button type="button" className={btn} onClick={(e) => (setMode(mode === '3d' ? 'svg' : '3d'), audio.sfx('select'), e.currentTarget.blur())}>
                {mode === '3d' ? 'Vista plana (ligera)' : 'Vista 3D'}
              </button>
            )}
          </div>
        )}
        {mode === '3d' && gl && controls && <span className="pointer-events-none absolute bottom-[3%] right-[1.5%] font-mono text-[0.55cqw] uppercase tracking-[0.15em] text-white/45">Arrastra para girar · rueda para el zoom · clic en una región</span>}
        <Corners size="0.7cqw" className="border-[#F2D9A0]/50" />
      </div>
      {panel && (
        <div className="flex min-w-0 flex-1 flex-col gap-[0.8cqh]">
          <div className="flex flex-wrap gap-[0.3cqw]">
            {DOMAINS.map((x, i) => (
              <button
                key={x.id}
                type="button"
                disabled={i >= built}
                onClick={(e) => (pick(x), e.currentTarget.blur())}
                className="border px-[0.5cqw] py-[0.2cqh] font-hud text-[0.64cqw] font-bold uppercase tracking-[0.1em] text-white disabled:opacity-20"
                style={{ borderColor: x.id === selected ? '#fff' : `${x.color}88`, background: x.id === selected ? `${x.color}44` : 'rgb(0 0 0 / 0.55)' }}
              >
                {x.name}
              </button>
            ))}
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col border bg-black/65 px-[1cqw] py-[0.9cqh]" style={{ borderColor: d ? `${d.color}88` : 'rgb(242 217 160 / 0.25)' }}>
            {d ? (
              <>
                <div className="flex flex-wrap items-center gap-[0.5cqw]">
                  <span className="font-mono text-[0.58cqw] uppercase tracking-[0.2em]" style={{ color: d.color }}>
                    {KIND_LABEL[d.kind]}
                  </span>
                  <OriginTag kind="comic" short />
                </div>
                <p className="mt-[0.3cqh] font-display text-[1.9cqw] uppercase leading-none text-white">{d.name}</p>
                <p className="mt-[0.8cqh] font-body text-[0.84cqw] leading-snug text-white/88">{d.what}</p>
                <p className="mt-[0.7cqh] font-hud text-[0.64cqw] font-bold uppercase tracking-[0.16em] text-white/50">Quién</p>
                <p className="font-body text-[0.8cqw] leading-snug text-white/80">{d.who}</p>
                <p className="mt-[0.7cqh] font-hud text-[0.64cqw] font-bold uppercase tracking-[0.16em] text-white/50">Por qué importa</p>
                <p className="font-body text-[0.8cqw] leading-snug text-white/80">{d.role}</p>
              </>
            ) : (
              <>
                <p className="font-hud text-[0.86cqw] font-bold uppercase tracking-[0.2em] text-[#F2D9A0]">Selecciona una región</p>
                <p className="mt-[0.8cqh] font-body text-[0.82cqw] leading-snug text-white/75">Cada dominio procede de una realidad destruida. Doom nombra un barón para gobernar cada uno.</p>
                <p className="mt-auto font-body text-[0.72cqw] leading-snug text-white/50">Se muestran algunos dominios de los cómics; Battleworld tiene muchos más.</p>
              </>
            )}
            <Corners size="0.6cqw" className="border-white/25" />
          </div>
        </div>
      )}
    </div>
  )
}
