import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { usePrevStep, useStepReveal } from '../../../scenes/kit/useStepReveal'
import type { SceneComponentProps } from '../../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Escena 6 · El Teseracto
   Cubo 3D interactivo (arrastrar para rotar, con inercia). Cada paso
   del relato provoca un pulso de energía. Importante: NO se menciona
   todavía la Gema del Espacio (se revela en el capítulo de las Gemas).
   ═══════════════════════════════════════════════════════════════ */

const FACTS = [
  { year: '1942', text: 'Red Skull lo encuentra escondido en Noruega.' },
  { year: '1943', text: 'HYDRA usa su energía para crear armas.' },
  { year: '1945', text: 'Howard Stark lo recupera del fondo del océano.' },
  { year: '2011', text: 'S.H.I.E.L.D. lo custodia y estudia en secreto.' },
]

export const TESSERACT_STEPS = FACTS.length + 1

const fresnelVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
const fresnelFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float f = pow(1.0 - abs(dot(vNormal, vView)), 2.2);
    gl_FragColor = vec4(uColor * (0.18 + f * 1.5) * uPower, 0.12 + f * 0.6);
  }
`
const coreVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const coreFragment = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  varying vec3 vPos;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  void main() {
    float n = noise(vPos * 3.0 + uTime * 0.6) * 0.6 + noise(vPos * 7.0 - uTime) * 0.4;
    vec3 deep = vec3(0.05, 0.25, 0.9);
    vec3 hot = vec3(0.75, 0.95, 1.0);
    gl_FragColor = vec4(mix(deep, hot, smoothstep(0.35, 0.85, n)) * uPower, 0.85);
  }
`

function haloTexture(): THREE.Texture {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(140,210,255,0.85)')
  grad.addColorStop(0.35, 'rgba(60,140,255,0.35)')
  grad.addColorStop(1, 'rgba(0,40,120,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

function TesseractCanvas({ pulse }: { pulse: number }) {
  const host = useRef<HTMLDivElement>(null)
  const power = useRef({ value: 0 })
  const hover = useRef(false)

  // Pulso de energía al avanzar el relato
  useEffect(() => {
    if (pulse <= 0) return
    gsap.fromTo(power.current, { value: 2.4 }, { value: 1, duration: 1.6, ease: 'power3.out' })
  }, [pulse])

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
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 8)

    const cube = new THREE.Group()
    cube.rotation.set(0.5, 0.7, 0)
    scene.add(cube)

    const disposables: { dispose: () => void }[] = []
    const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x)

    // Capa exterior (fresnel)
    const outerGeo = keep(new THREE.BoxGeometry(2, 2, 2))
    const fresnel = keep(
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color('#4FA8FF') }, uPower: { value: 1 } },
        vertexShader: fresnelVertex,
        fragmentShader: fresnelFragment,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    )
    cube.add(new THREE.Mesh(outerGeo, fresnel))

    // Núcleo de energía
    const coreMat = keep(
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uPower: { value: 1 } },
        vertexShader: coreVertex,
        fragmentShader: coreFragment,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    const core = new THREE.Mesh(keep(new THREE.BoxGeometry(0.9, 0.9, 0.9)), coreMat)
    cube.add(core)

    // Aristas: cubo exterior, cubo interior y uniones (proyección de hipercubo)
    const lineMat = keep(new THREE.LineBasicMaterial({ color: '#CFEFFF', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }))
    const outerEdges = new THREE.LineSegments(keep(new THREE.EdgesGeometry(outerGeo)), lineMat)
    cube.add(outerEdges)
    const innerEdges = new THREE.LineSegments(keep(new THREE.EdgesGeometry(keep(new THREE.BoxGeometry(1.15, 1.15, 1.15)))), lineMat)
    cube.add(innerEdges)
    const links: number[] = []
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) links.push(x, y, z, x * 0.575, y * 0.575, z * 0.575)
    const linkGeo = keep(new THREE.BufferGeometry())
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(links, 3))
    const linkMat = keep(new THREE.LineBasicMaterial({ color: '#7CC4FF', transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending }))
    cube.add(new THREE.LineSegments(linkGeo, linkMat))

    // Chispas interiores
    const sparkCount = 260
    const sp = new Float32Array(sparkCount * 3)
    for (let i = 0; i < sp.length; i++) sp[i] = (Math.random() - 0.5) * 1.7
    const sparkGeo = keep(new THREE.BufferGeometry())
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const sparkMat = keep(new THREE.PointsMaterial({ color: '#BFE6FF', size: 0.035, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }))
    const sparks = new THREE.Points(sparkGeo, sparkMat)
    cube.add(sparks)

    // Halo
    const haloTex = keep(haloTexture())
    const haloMat = keep(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    const halo = new THREE.Sprite(haloMat)
    halo.scale.setScalar(3.6)
    halo.renderOrder = -1
    scene.add(halo)

    // Interacción: arrastrar con inercia
    const vel = new THREE.Vector2(0, 0)
    let dragging = false
    let last = { x: 0, y: 0 }
    const canvas = renderer.domElement
    const onDown = (e: PointerEvent) => {
      dragging = true
      last = { x: e.clientX, y: e.clientY }
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = 'grabbing'
      audio.sfx('hover')
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      vel.x += (e.clientY - last.y) * 0.0009
      vel.y += (e.clientX - last.x) * 0.0009
      last = { x: e.clientX, y: e.clientY }
    }
    const onUp = () => {
      dragging = false
      canvas.style.cursor = 'grab'
    }
    const onEnter = () => (hover.current = true)
    const onLeave = () => (hover.current = false)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('pointerenter', onEnter)
    canvas.addEventListener('pointerleave', onLeave)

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

    // Entrada: el cubo "se enciende"
    gsap.to(power.current, { value: 1, duration: 2.4, ease: 'power2.out', delay: 0.4 })

    let time = 0
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.1)
      time += dt
      const p = power.current.value * (hover.current ? 1.25 : 1)
      fresnel.uniforms.uPower.value = p
      coreMat.uniforms.uTime.value = time
      coreMat.uniforms.uPower.value = p
      lineMat.opacity = Math.min(1, 0.35 + p * 0.55)
      haloMat.opacity = Math.min(1, p * 0.75)
      halo.scale.setScalar(3.4 + p * 0.7 + Math.sin(time * 2) * 0.1)

      if (!dragging && !reduced) vel.y += 0.00012
      cube.rotation.x += vel.x
      cube.rotation.y += vel.y
      vel.multiplyScalar(dragging ? 0.8 : 0.94)
      innerEdges.rotation.set(Math.sin(time * 0.5) * 0.08, -Math.sin(time * 0.4) * 0.08, 0)
      core.scale.setScalar(1 + Math.sin(time * 2.4) * 0.03 * p)
      sparks.rotation.y = time * 0.4
      sparks.rotation.x = time * 0.25
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerenter', onEnter)
      canvas.removeEventListener('pointerleave', onLeave)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      canvas.remove()
    }
  }, [])

  return <div ref={host} className="absolute inset-0" />
}

export function Tesseract({ step }: SceneComponentProps) {
  const root = useRef<HTMLDivElement>(null)
  const prevRef = usePrevStep()
  const pulse = Math.max(step, 0)
  useStepReveal(root, step)

  useGSAP(
    () => {
      const from = prevRef.current
      prevRef.current = step
      if (from >= 0 && step > from) audio.sfx('reveal')
      if (from < 0) gsap.fromTo('.js-cube-wrap', { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 2, ease: 'expo.out', delay: 0.3 })
    },
    { scope: root, dependencies: [step] },
  )

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden">
      <div className="js-cube-wrap invisible absolute inset-y-0 right-0 w-[56cqw]">
        <TesseractCanvas pulse={pulse} />
        <p className="pointer-events-none absolute bottom-[13cqh] left-0 right-0 text-center font-hud text-[0.8cqw] font-bold uppercase tracking-[0.45em] text-[#9FD3FF]/70">
          Arrastra para rotar
        </p>
      </div>

      <div className="pointer-events-none absolute left-[6cqw] top-1/2 w-[40cqw] -translate-y-1/2">
        <p data-at={0} data-fx="fade" className="reveal-block font-hud text-[0.95cqw] font-bold uppercase tracking-[0.5em] text-[#7CC4FF]">
          Objeto clasificado · 0001
        </p>
        <h2 data-at={0} data-fx="mask" className="reveal-block mt-[1.2cqh] font-display text-[6cqw] uppercase leading-none text-white">
          El Teseracto
        </h2>
        <p data-at={0} data-fx="rise" className="reveal-block mt-[2cqh] font-body text-[1.8cqw] font-light leading-snug text-white/85">
          Un cubo de energía azul con un poder que nadie comprende del todo.
        </p>
        <ol className="mt-[4cqh] space-y-[1.8cqh]">
          {FACTS.map((f, i) => (
            <li key={f.year} data-at={i + 1} data-fx="slide-left" className="reveal-block flex items-baseline gap-[1.4cqw]">
              <span className="w-[5cqw] shrink-0 font-display text-[1.9cqw] leading-none text-[#7CC4FF]">{f.year}</span>
              <span className="font-body text-[1.6cqw] leading-snug text-white/90">{f.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
