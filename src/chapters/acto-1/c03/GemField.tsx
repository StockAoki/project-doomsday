import { gsap } from 'gsap'
import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { GEMS } from './gemData'

/* ═══════════════════════════════════════════════════════════════
   Seis gemas en 3D (Three.js), compartido por:
   · Escena 2 (layout "ring"): carrusel interactivo, hover y clic.
   · Escena 12 (layout "drift"): flotan dispersas en la oscuridad.
   Se controla desde fuera con un objeto mutable (`ctrl`) que GSAP anima.
   Si existe `models/gema.glb` en el futuro, basta con sustituir la
   geometría facetada aquí: el resto de la escena no cambia.
   ═══════════════════════════════════════════════════════════════ */

export interface GemFieldCtrl {
  /** Aparición 0–1. */
  presence: number
  /** Gema enfocada por la cámara (-1 = ninguna). */
  focus: number
  /** Gema bajo el puntero (-1 = ninguna). */
  hover: number
  /** Atmósfera violeta y dorada 0–1 (escena final). */
  tint: number
  /** Intensidad del brillo 0–1. */
  glow: number
}

function halo(rgb: string, soft = false): THREE.Texture {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, `rgba(${rgb},${soft ? 0.5 : 0.95})`)
  grad.addColorStop(soft ? 0.5 : 0.25, `rgba(${rgb},${soft ? 0.18 : 0.35})`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

export function GemField({
  ctrl,
  layout,
  onHover,
  onPick,
}: {
  ctrl: RefObject<GemFieldCtrl>
  layout: 'ring' | 'drift'
  onHover?: (i: number) => void
  onPick?: (i: number) => void
}) {
  const host = useRef<HTMLDivElement>(null)
  const cb = useRef({ onHover, onPick })
  useEffect(() => {
    cb.current = { onHover, onPick }
  })

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    const reduced = prefersReducedMotion()
    const interactive = layout === 'ring'
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    const home = new THREE.Vector3(0, layout === 'ring' ? 1.1 : 0, 10)
    camera.position.copy(home)
    const disposables: { dispose: () => void }[] = []
    const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x)
    const additive = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } as const

    scene.add(new THREE.AmbientLight(0x8088aa, 0.5))
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(3, 5, 6)
    scene.add(keyLight)

    const carousel = new THREE.Group()
    scene.add(carousel)

    const gemGeo = keep(new THREE.IcosahedronGeometry(0.42, 0))
    const coreGeo = keep(new THREE.IcosahedronGeometry(0.2, 1))
    const ringGeo = keep(new THREE.TorusGeometry(0.72, 0.006, 6, 80))
    const hitGeo = keep(new THREE.SphereGeometry(0.8, 12, 10))
    const hitMat = keep(new THREE.MeshBasicMaterial({ visible: false }))

    const items = GEMS.map((g, i) => {
      const group = new THREE.Group()
      const color = new THREE.Color(g.color)
      const mat = keep(
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.55, metalness: 0.25, roughness: 0.12, flatShading: true, transparent: true }),
      )
      const mesh = new THREE.Mesh(gemGeo, mat)
      mesh.scale.set(1, 1.3, 0.85)
      group.add(mesh)
      const coreMat = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(g.light), ...additive, opacity: 0.8 }))
      const core = new THREE.Mesh(coreGeo, coreMat)
      group.add(core)
      const haloMat = keep(new THREE.SpriteMaterial({ map: keep(halo(g.rgb)), ...additive }))
      const sprite = new THREE.Sprite(haloMat)
      sprite.scale.setScalar(2.6)
      group.add(sprite)
      const ringMat = keep(new THREE.MeshBasicMaterial({ color, ...additive, opacity: 0.6 }))
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.rotation.x = Math.PI / 2.3
      group.add(ring)
      const ring2 = new THREE.Mesh(ringGeo, ringMat)
      ring2.rotation.set(Math.PI / 3, Math.PI / 4, 0)
      ring2.scale.setScalar(0.82)
      group.add(ring2)
      // Partículas de energía en órbita
      const n = reduced ? 16 : 42
      const pp = new Float32Array(n * 3)
      const seeds = Array.from({ length: n }, () => ({ r: 0.55 + Math.random() * 0.55, a: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.2, y: (Math.random() - 0.5) * 0.9 }))
      const pGeo = keep(new THREE.BufferGeometry())
      pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3))
      const pMat = keep(new THREE.PointsMaterial({ color: new THREE.Color(g.light), size: 0.035, ...additive, opacity: 0.85 }))
      group.add(new THREE.Points(pGeo, pMat))
      const light = new THREE.PointLight(color, 2.2, 4.5)
      group.add(light)
      const hit = new THREE.Mesh(hitGeo, hitMat)
      hit.userData.index = i
      group.add(hit)

      // Posición base
      const base = new THREE.Vector3()
      if (layout === 'ring') {
        const a = (i / GEMS.length) * Math.PI * 2
        base.set(Math.sin(a) * 3.3, 0, Math.cos(a) * 3.3)
      } else {
        const a = (i / GEMS.length) * Math.PI * 2 + 0.4
        base.set(Math.cos(a) * (2.6 + (i % 2) * 1.2), Math.sin(a) * 1.4 + (i % 3) * 0.2 + 0.55, -1.5 - (i % 3) * 1.4)
      }
      group.position.copy(base)
      carousel.add(group)
      return { group, mesh, mat, core, coreMat, sprite, haloMat, ring, ring2, ringMat, pp, pGeo, pMat, seeds, light, hit, base, focusAmt: 0, hoverAmt: 0, phase: i * 1.7 }
    })

    // Estrellas
    const starCount = reduced ? 300 : 900
    const sp = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 50
      sp[i * 3 + 1] = (Math.random() - 0.5) * 30
      sp[i * 3 + 2] = -10 - Math.random() * 25
    }
    const starGeo = keep(new THREE.BufferGeometry())
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const starMat = keep(new THREE.PointsMaterial({ color: '#d6dcff', size: 0.06, ...additive, opacity: 0.75 }))
    scene.add(new THREE.Points(starGeo, starMat))

    // Nebulosas violeta y dorada (escena final)
    const violetMat = keep(new THREE.SpriteMaterial({ map: keep(halo('120,40,200', true)), ...additive, opacity: 0 }))
    const violet = new THREE.Sprite(violetMat)
    violet.position.set(-4, 1.5, -12)
    violet.scale.setScalar(26)
    scene.add(violet)
    const goldMat = keep(new THREE.SpriteMaterial({ map: keep(halo('230,170,60', true)), ...additive, opacity: 0 }))
    const gold = new THREE.Sprite(goldMat)
    gold.position.set(5, -2, -14)
    gold.scale.setScalar(22)
    scene.add(gold)

    // Puntero
    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2(9, 9)
    const look = { x: 0, y: 0 }
    let hovered = -1
    const hits = items.map((it) => it.hit)
    const pick = () => {
      if (!interactive) return -1
      ray.setFromCamera(ndc, camera)
      const h = ray.intersectObjects(hits, false)[0]
      return h ? (h.object.userData.index as number) : -1
    }
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
      look.x = ndc.x
      look.y = ndc.y
    }
    const onLeave = () => ndc.set(9, 9)
    const onClick = (e: PointerEvent) => {
      onMove(e)
      const i = pick()
      if (i >= 0) cb.current.onPick?.(i)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    if (interactive) el.addEventListener('pointerup', onClick)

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

    const tmp = new THREE.Vector3()
    const camTarget = new THREE.Vector3()
    const lookTarget = new THREE.Vector3()
    const lookNow = new THREE.Vector3()
    let spin = 0
    let spinSpeed = 0.16
    let time = 0

    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      const c = ctrl.current
      const m = reduced ? 0.25 : 1

      // Hover (solo en modo interactivo y sin foco)
      const h = c.focus < 0 ? pick() : -1
      if (h !== hovered) {
        hovered = h
        el.style.cursor = h >= 0 ? 'pointer' : ''
        cb.current.onHover?.(h)
      }
      c.hover = hovered

      // Carrusel: se frena con hover o foco
      if (c.focus >= 0 && layout === 'ring') {
        // Gira el carrusel hasta traer la gema enfocada al frente
        let target = -(c.focus / GEMS.length) * Math.PI * 2
        target += Math.PI * 2 * Math.round((spin - target) / (Math.PI * 2))
        spin += (target - spin) * 0.06
        spinSpeed = 0
      } else {
        const targetSpeed = layout === 'ring' ? (hovered >= 0 ? 0 : 0.16) : 0.03
        spinSpeed += (targetSpeed - spinSpeed) * 0.05
        spin += dt * spinSpeed * m
      }
      carousel.rotation.y = spin
      carousel.scale.setScalar(0.4 + 0.6 * c.presence)

      items.forEach((it, i) => {
        const isFocus = c.focus === i
        it.focusAmt += ((isFocus ? 1 : 0) - it.focusAmt) * 0.08
        it.hoverAmt += ((hovered === i ? 1 : 0) - it.hoverAmt) * 0.12
        const other = c.focus >= 0 && !isFocus ? 1 : 0
        const bob = Math.sin(time * 0.9 + it.phase) * (layout === 'ring' ? 0.12 : 0.25) * m
        it.group.position.set(it.base.x, it.base.y + bob, it.base.z)
        if (layout === 'drift') it.group.position.x += Math.sin(time * 0.2 + it.phase) * 0.3 * m
        it.mesh.rotation.y += dt * (0.5 + it.hoverAmt * 2.2 + it.focusAmt * 0.6) * m
        it.mesh.rotation.x = Math.sin(time * 0.6 + it.phase) * 0.3
        const pulse = 1 + Math.sin(time * 2.4 + it.phase) * 0.06
        const s = (1 + it.hoverAmt * 0.3 + it.focusAmt * 0.15) * pulse
        it.mesh.scale.set(s, s * 1.3, s * 0.85)
        it.core.scale.setScalar(pulse * (1 + it.hoverAmt * 0.4))
        const vis = c.presence * (1 - other * 0.8)
        it.mat.opacity = Math.min(1, vis * 1.2)
        it.mat.emissiveIntensity = (0.45 + it.hoverAmt * 0.6 + it.focusAmt * 0.4) * c.glow
        it.coreMat.opacity = 0.8 * vis
        it.haloMat.opacity = vis * (0.55 + it.hoverAmt * 0.45) * c.glow
        it.sprite.scale.setScalar((2.4 + it.hoverAmt * 1.2 + it.focusAmt * 0.8) * pulse)
        it.ringMat.opacity = vis * (0.35 + it.hoverAmt * 0.5)
        it.ring.rotation.z += dt * (0.6 + it.hoverAmt * 3) * m
        it.ring2.rotation.y += dt * (0.8 + it.hoverAmt * 3) * m
        it.light.intensity = 2.2 * vis * c.glow * (1 + it.hoverAmt)
        it.pMat.opacity = 0.85 * vis
        for (let k = 0; k < it.seeds.length; k++) {
          const sd = it.seeds[k]
          const a = sd.a + time * sd.s * (1 + it.hoverAmt * 2) * m
          const r = sd.r * (1 + it.hoverAmt * 0.3)
          it.pp[k * 3] = Math.cos(a) * r
          it.pp[k * 3 + 1] = sd.y + Math.sin(a * 1.7) * 0.08
          it.pp[k * 3 + 2] = Math.sin(a) * r
        }
        it.pGeo.attributes.position.needsUpdate = true
      })

      violetMat.opacity = c.tint * 0.55
      goldMat.opacity = c.tint * 0.35
      starMat.opacity = 0.75 * Math.max(0.3, c.presence)

      // Cámara: dolly cinematográfico hacia la gema enfocada
      if (c.focus >= 0) {
        items[c.focus].group.getWorldPosition(tmp)
        camTarget.set(tmp.x + 1.1, tmp.y + 0.15, tmp.z + 3.1)
        lookTarget.set(tmp.x + 1.1, tmp.y, tmp.z)
      } else {
        camTarget.set(home.x + look.x * 0.6, home.y + look.y * 0.35, home.z)
        lookTarget.set(0, layout === 'ring' ? -0.2 : 0, 0)
      }
      camera.position.lerp(camTarget, c.focus >= 0 ? 0.06 : 0.04)
      lookNow.lerp(lookTarget, 0.07)
      camera.lookAt(lookNow)
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerup', onClick)
      el.style.cursor = ''
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [ctrl, layout])

  return <div ref={host} className="absolute inset-0" />
}
