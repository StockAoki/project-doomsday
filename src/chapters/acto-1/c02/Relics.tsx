import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { EASE } from '../../../animations/presets'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { Split } from '../../../scenes/kit/Kit'
import { deferAtmosphere, usePrevStep } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 9 · Transición
   El Teseracto y el cetro flotan en la oscuridad (Three.js).
   0  Aparecen los objetos
   1  "Estos objetos no eran simples armas."
   2  "Formaban parte de algo mucho más poderoso." (seis luces lejanas)
   3  Próximo capítulo · 03 — Las Gemas del Infinito
   El ratón inclina ligeramente la cámara.
   ═══════════════════════════════════════════════════════════════ */

export const RELICS_STEPS = 4

interface RelicCtrl {
  presence: number
  glow: number
  stones: number
}

function haloTexture(rgb: string): THREE.Texture {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, `rgba(${rgb},0.9)`)
  grad.addColorStop(0.3, `rgba(${rgb},0.35)`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

// Seis luces lejanas (sin nombrarlas: se revelan en el Capítulo 03)
const DISTANT = ['79,168,255', '255,214,80', '255,70,70', '180,90,255', '80,230,120', '255,150,60']

function RelicsCanvas({ ctrl }: { ctrl: MutableRefObject<RelicCtrl> }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return
    }
    const reduced = prefersReducedMotion()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0.2, 9)
    const disposables: { dispose: () => void }[] = []
    const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x)
    const additive = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } as const

    const root = new THREE.Group()
    scene.add(root)

    // Luces
    scene.add(new THREE.AmbientLight(0x8890b0, 0.35))
    const rim = new THREE.DirectionalLight(0xb48cff, 1.4)
    rim.position.set(-3, 4, -2)
    scene.add(rim)
    const key = new THREE.DirectionalLight(0xffe2a8, 0.8)
    key.position.set(4, 2, 5)
    scene.add(key)

    // ── Teseracto ──
    const tess = new THREE.Group()
    tess.position.set(-1.95, 0.15, 0)
    root.add(tess)
    const lineMat = keep(new THREE.LineBasicMaterial({ color: '#CFEFFF', opacity: 0.9, ...additive }))
    const outerBox = keep(new THREE.BoxGeometry(1.3, 1.3, 1.3))
    tess.add(new THREE.LineSegments(keep(new THREE.EdgesGeometry(outerBox)), lineMat))
    const inner = new THREE.LineSegments(keep(new THREE.EdgesGeometry(keep(new THREE.BoxGeometry(0.72, 0.72, 0.72)))), lineMat)
    tess.add(inner)
    const links: number[] = []
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) links.push(x * 0.65, y * 0.65, z * 0.65, x * 0.36, y * 0.36, z * 0.36)
    const linkGeo = keep(new THREE.BufferGeometry())
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(links, 3))
    tess.add(new THREE.LineSegments(linkGeo, keep(new THREE.LineBasicMaterial({ color: '#7CC4FF', opacity: 0.45, ...additive }))))
    const shellMat = keep(new THREE.MeshBasicMaterial({ color: '#4FA8FF', opacity: 0.1, side: THREE.DoubleSide, ...additive }))
    tess.add(new THREE.Mesh(outerBox, shellMat))
    const coreMat = keep(new THREE.MeshBasicMaterial({ color: '#3D8BFF', opacity: 0.7, ...additive }))
    const core = new THREE.Mesh(keep(new THREE.BoxGeometry(0.55, 0.55, 0.55)), coreMat)
    tess.add(core)
    const blueHalo = keep(haloTexture('110,190,255'))
    const tessHaloMat = keep(new THREE.SpriteMaterial({ map: blueHalo, ...additive }))
    const tessHalo = new THREE.Sprite(tessHaloMat)
    tessHalo.scale.setScalar(3.4)
    tess.add(tessHalo)
    const tessLight = new THREE.PointLight(0x4fa8ff, 2, 6)
    tess.add(tessLight)

    // ── Cetro ──
    const scep = new THREE.Group()
    scep.position.set(1.95, 0.05, 0)
    scep.rotation.z = -0.32
    root.add(scep)
    const gold = keep(new THREE.MeshStandardMaterial({ color: '#C9A24A', metalness: 0.9, roughness: 0.32 }))
    const shaft = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.04, 0.055, 3, 14)), gold)
    shaft.position.y = -1.25
    scep.add(shaft)
    const collar = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.1, 0.07, 0.3, 14)), gold)
    collar.position.y = 0.3
    scep.add(collar)
    const prongGeo = keep(new THREE.TorusGeometry(0.42, 0.035, 8, 40, Math.PI * 0.85))
    const left = new THREE.Mesh(prongGeo, gold)
    left.position.set(0.05, 0.86, 0)
    left.rotation.z = Math.PI * 0.55
    scep.add(left)
    const right = new THREE.Mesh(prongGeo, gold)
    right.position.set(-0.05, 0.86, 0)
    right.rotation.z = Math.PI * 0.6
    right.scale.x = -1
    scep.add(right)
    const spike = new THREE.Mesh(keep(new THREE.ConeGeometry(0.06, 0.5, 10)), gold)
    spike.position.y = 1.4
    scep.add(spike)
    const gemMat = keep(new THREE.MeshBasicMaterial({ color: '#8FDcff' }))
    const gem = new THREE.Mesh(keep(new THREE.IcosahedronGeometry(0.16, 1)), gemMat)
    gem.position.y = 0.82
    scep.add(gem)
    const gemHaloMat = keep(new THREE.SpriteMaterial({ map: blueHalo, ...additive }))
    const gemHalo = new THREE.Sprite(gemHaloMat)
    gemHalo.position.y = 0.82
    gemHalo.scale.setScalar(1.6)
    scep.add(gemHalo)
    const gemLight = new THREE.PointLight(0x6fd0ff, 1.6, 4)
    gemLight.position.y = 0.82
    scep.add(gemLight)

    // ── Estrellas y luces lejanas ──
    const starCount = reduced ? 300 : 900
    const sp = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 40
      sp[i * 3 + 1] = (Math.random() - 0.5) * 24
      sp[i * 3 + 2] = -8 - Math.random() * 20
    }
    const starGeo = keep(new THREE.BufferGeometry())
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const starMat = keep(new THREE.PointsMaterial({ color: '#C9D4FF', size: 0.05, opacity: 0.8, ...additive }))
    scene.add(new THREE.Points(starGeo, starMat))

    const distant = DISTANT.map((rgb, i) => {
      const mat = keep(new THREE.SpriteMaterial({ map: keep(haloTexture(rgb)), opacity: 0, ...additive }))
      const s = new THREE.Sprite(mat)
      const a = (i / DISTANT.length) * Math.PI * 2 + Math.PI / 2
      s.position.set(Math.cos(a) * 4.6, Math.sin(a) * 2.6 + 0.3, -7)
      s.scale.setScalar(1.1)
      scene.add(s)
      return { s, mat, phase: i * 1.3 }
    })

    // Parallax con el ratón
    const look = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      look.x = ((e.clientX - b.left) / b.width - 0.5) * 2
      look.y = ((e.clientY - b.top) / b.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)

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

    let time = 0
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.1)
      time += dt
      const c = ctrl.current
      const m = reduced ? 0.3 : 1
      root.scale.setScalar(0.6 + 0.4 * c.presence)
      tess.position.y = -0.05 + Math.sin(time * 0.8) * 0.12 * m
      tess.rotation.x += dt * 0.25 * m
      tess.rotation.y += dt * 0.4 * m
      inner.rotation.set(Math.sin(time * 0.6) * 0.15, -Math.sin(time * 0.5) * 0.15, 0)
      scep.position.y = -0.32 + Math.sin(time * 0.7 + 1.5) * 0.14 * m
      scep.rotation.y = Math.sin(time * 0.35) * 0.6 * m
      const pulse = 1 + Math.sin(time * 2.2) * 0.08 * c.glow
      const g = c.presence * (0.55 + 0.45 * c.glow)
      lineMat.opacity = 0.9 * c.presence
      shellMat.opacity = 0.1 * g
      coreMat.opacity = 0.75 * g
      core.scale.setScalar(pulse)
      tessHaloMat.opacity = 0.85 * g
      tessHalo.scale.setScalar(3 + c.glow * 0.9 * pulse)
      tessLight.intensity = 2.4 * g
      gemHaloMat.opacity = g
      gemHalo.scale.setScalar(1.4 + c.glow * 0.8 * pulse)
      gemLight.intensity = 1.8 * g
      gold.emissive.setRGB(0.08 * c.glow, 0.05 * c.glow, 0)
      distant.forEach((d) => {
        d.mat.opacity = c.stones * (0.55 + 0.35 * Math.sin(time * 1.4 + d.phase))
      })
      camera.position.x += (look.x * 0.5 - camera.position.x) * 0.04
      camera.position.y += (0.2 - look.y * 0.3 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [ctrl])

  return <div ref={host} className="absolute inset-0" />
}

export function Relics({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const ctrl = useRef<RelicCtrl>({ presence: 0, glow: 0, stones: 0 })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = prefersReducedMotion()
      const from = prevRef.current
      prevRef.current = step
      const reached = (n: number) => from < n && step >= n
      const tl = gsap.timeline({ defaults: { ease: EASE.cine }, delay: from < 0 ? 0.3 : 0 })
      const showLine = (i: number) => {
        tl.set(q(`.js-line-${i}`), { autoAlpha: 1 }).fromTo(q(`.js-line-${i} .js-word`), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: reduced ? 0 : 0.07 }, '<')
      }

      if (reached(0)) {
        deferAtmosphere({ intensity: 0.15, fog: 0.4 })
        tl.to(ctrl.current, { presence: 1, duration: reduced ? 0.5 : 3, ease: 'power2.out' })
          .add(() => audio.sfx('reveal'), 0.2)
          .fromTo(q('.js-label'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.25 }, 1.4)
      }
      if (reached(1)) {
        showLine(0)
        tl.to(ctrl.current, { glow: 0.5, duration: 1.4 }, '<')
      }
      if (reached(2)) {
        tl.to(q('.js-line-0'), { opacity: 0.45, duration: 0.6 })
        showLine(1)
        tl.to(ctrl.current, { glow: 1, duration: 1.8, ease: 'power2.inOut' }, '<')
          .add(() => {
            audio.sfx('thunder')
            deferAtmosphere({ intensity: 0.4, energy: 0.3 })
          }, '<0.6')
          .to(ctrl.current, { stones: 1, duration: reduced ? 0.6 : 3, ease: 'power1.inOut' }, '<0.4')
      }
      if (reached(3)) {
        deferAtmosphere({ energy: 0 })
        tl.to(q('.js-lines, .js-label'), { autoAlpha: 0, y: -10, duration: 0.8, ease: EASE.in })
          .to(q('.js-canvas'), { autoAlpha: 0.22, scale: 0.92, filter: reduced ? 'none' : 'blur(3px)', duration: 1.6, ease: EASE.heavy }, '<')
          .set(q('.js-next'), { autoAlpha: 1 })
          .fromTo(q('.js-next-kicker'), { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '0.55em', duration: 1.2 }, '-=0.6')
          .fromTo(
            q('.js-next .js-char'),
            { autoAlpha: 0, scale: reduced ? 1 : 1.6, filter: reduced ? 'none' : 'blur(12px)' },
            { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: reduced ? 0 : 0.035 },
            '-=0.8',
          )
          .add(() => audio.sfx('impact'), '<0.3')
          .fromTo(q('.js-next .js-char'), { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 1.6, stagger: 0.03, ease: 'power2.inOut' }, '-=0.3')
          .fromTo(q('.js-next-hint'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, '-=1')
      }
      if (from < 0 && step > 0) tl.progress(1)
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-canvas absolute inset-0">
        <RelicsCanvas ctrl={ctrl} />
      </div>

      <p className="js-label invisible absolute left-[27cqw] top-[69cqh] -translate-x-1/2 font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#9FD3FF]">
        El Teseracto
      </p>
      <p className="js-label invisible absolute left-[73cqw] top-[76cqh] -translate-x-1/2 font-hud text-[0.85cqw] font-bold uppercase tracking-[0.45em] text-[#E0B85A]">
        El cetro de Loki
      </p>

      <div className="js-lines pointer-events-none absolute inset-x-0 top-[9cqh] text-center">
        <p className="js-line-0 invisible font-display text-[3.2cqw] uppercase leading-[1.05] text-white">
          <Split text="Estos objetos no eran simples armas." />
        </p>
        <p className="js-line-1 invisible mt-[1.4cqh] font-display text-[3.2cqw] uppercase leading-[1.05] text-[#F2C14E]" style={{ textShadow: '0 0 2cqw rgb(242 193 78 / 0.35)' }}>
          <Split text="Formaban parte de algo mucho más poderoso." />
        </p>
      </div>

      <div className="js-next invisible absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="js-next-kicker font-hud text-[1.1cqw] font-bold uppercase tracking-[0.55em] text-[var(--act-accent)]">Próximo capítulo · 03</p>
        <h2 className="mt-[2.4cqh] font-display text-[7.4cqw] uppercase leading-none">
          <Split text="Las Gemas del Infinito" by="char" itemClassName="text-act-metal" />
        </h2>
        <p className="js-next-hint mt-[4cqh] font-hud text-[0.9cqw] font-bold uppercase tracking-[0.4em] text-white/45">Espacio para cerrar el capítulo</p>
      </div>
    </div>
  )
}
