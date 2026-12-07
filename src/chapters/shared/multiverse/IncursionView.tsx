import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import type { IncursionCtl } from './incursion'

/* ═══════════════════════════════════════════════════════════════
   Escena Three.js de una incursión (reutilizable).
   Dos planetas, campos de energía, una frontera dimensional que se
   deforma y agrieta, partículas y fragmentos en la colisión.
   Lee un IncursionCtl mutable en cada fotograma (sin re-render).
   Optimizada para laptops: DPR ≤ 1.25, ~1200 partículas, sin
   post-procesado, y se pausa con la tecla P.
   ═══════════════════════════════════════════════════════════════ */

function planetTexture(hex: string, seed: number) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const g = c.getContext('2d')!
  const base = new THREE.Color(hex)
  g.fillStyle = `#${base.clone().multiplyScalar(0.35).getHexString()}`
  g.fillRect(0, 0, 512, 256)
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  for (let i = 0; i < 140; i++) {
    const col = base.clone().multiplyScalar(0.45 + rnd() * 0.8)
    g.fillStyle = `#${col.getHexString()}`
    g.globalAlpha = 0.25 + rnd() * 0.35
    g.beginPath()
    g.ellipse(rnd() * 512, rnd() * 256, 20 + rnd() * 70, 6 + rnd() * 20, rnd() * 0.6 - 0.3, 0, Math.PI * 2)
    g.fill()
  }
  g.globalAlpha = 1
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const FIELD_VERT = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`
const FIELD_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uAlpha;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.4);
    gl_FragColor = vec4(uColor, f * uAlpha);
  }`

const VEIL_VERT = /* glsl */ `
  uniform float uTime; uniform float uDistort;
  varying vec2 vUv; varying float vBulge;
  void main() {
    vUv = uv;
    vec3 p = position;
    float r = length(uv - 0.5);
    float wave = sin(p.x * 3.0 + uTime * 1.3) * cos(p.y * 2.6 - uTime * 0.9);
    float bulge = exp(-r * r * 9.0);
    p.z += (wave * 0.18 + bulge * 0.35 * sin(uTime * 0.7)) * uDistort;
    vBulge = bulge;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`
const VEIL_FRAG = /* glsl */ `
  uniform float uTime; uniform float uErode; uniform float uOpacity; uniform vec3 uColor;
  varying vec2 vUv; varying float vBulge;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float r = length(vUv - 0.5);
    float mask = smoothstep(0.5, 0.3, r);
    vec2 g = abs(fract(vUv * 18.0) - 0.5);
    float grid = smoothstep(0.47, 0.5, max(g.x, g.y)) * 0.35;
    float n = noise(vUv * 7.0 + uTime * 0.03) * 0.65 + noise(vUv * 15.0) * 0.35;
    float crackW = 0.012 + uErode * 0.03;
    float crack = smoothstep(crackW, 0.0, abs(n - 0.5)) * smoothstep(0.0, 0.3, uErode);
    vec3 col = uColor * (0.25 + grid) + vec3(1.0, 0.85, 1.0) * crack * 1.4;
    float a = (0.16 + grid * 0.6 + crack * 0.9 + vBulge * 0.1) * mask * uOpacity;
    gl_FragColor = vec4(col, a);
  }`

const DUST_VERT = /* glsl */ `
  uniform float uTime; uniform float uIntensity; uniform float uCollapse; uniform float uPx;
  attribute float aPhase; attribute float aSpeed;
  varying float vA;
  void main() {
    vec3 p = position;
    float ang = uTime * 0.15 * aSpeed + aPhase;
    float c = cos(ang), s = sin(ang);
    p.yz = mat2(c, -s, s, c) * p.yz;
    p.x = sin(uTime * aSpeed + aPhase * 3.0) * (0.15 + uIntensity * 1.1) * (0.4 + aSpeed);
    p += normalize(position + vec3(0.001)) * uCollapse * 5.0 * aSpeed;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vA = (0.25 + uIntensity * 0.75) * (1.0 - uCollapse * 0.6);
    gl_PointSize = (1.5 + aSpeed * 2.5) * uPx * (8.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`
const DUST_FRAG = /* glsl */ `
  uniform vec3 uColor; varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vA;
    gl_FragColor = vec4(uColor, a);
  }`

export function IncursionView({ ctl, className = '' }: { ctl: IncursionCtl; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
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
    host.appendChild(renderer.domElement)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 1.4, 9.5)
    camera.lookAt(0, 0, 0)

    scene.add(new THREE.AmbientLight(0xffffff, 0.35))
    const key = new THREE.DirectionalLight(0xffffff, 1.4)
    key.position.set(2, 3, 6)
    scene.add(key)
    const rim = new THREE.PointLight(0xffffff, 6, 20)
    rim.position.set(0, 0, 0)
    scene.add(rim)

    const disposables: { dispose(): void }[] = []
    const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)

    const sphere = track(new THREE.SphereGeometry(1, 64, 40))
    const fieldGeo = track(new THREE.SphereGeometry(1.32, 48, 32))
    const mkPlanet = (hex: string, seed: number) => {
      const tex = track(planetTexture(hex, seed))
      const mat = track(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0.05, emissive: new THREE.Color(hex), emissiveIntensity: 0.18 }))
      const mesh = new THREE.Mesh(sphere, mat)
      const fieldMat = track(new THREE.ShaderMaterial({ vertexShader: FIELD_VERT, fragmentShader: FIELD_FRAG, uniforms: { uColor: { value: new THREE.Color(hex) }, uAlpha: { value: 0.9 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
      const field = new THREE.Mesh(fieldGeo, fieldMat)
      const group = new THREE.Group()
      group.add(mesh, field)
      scene.add(group)
      return { group, mesh, mat, fieldMat }
    }
    const A = mkPlanet(ctl.colorA, 7)
    const B = mkPlanet(ctl.colorB, 19)
    A.mesh.rotation.z = 0.3
    B.mesh.rotation.z = -0.25

    // Frontera dimensional
    const veilGeo = track(new THREE.PlaneGeometry(4.6, 4.6, 72, 72))
    const veilMat = track(new THREE.ShaderMaterial({ vertexShader: VEIL_VERT, fragmentShader: VEIL_FRAG, uniforms: { uTime: { value: 0 }, uDistort: { value: 0 }, uErode: { value: 0 }, uOpacity: { value: 1 }, uColor: { value: new THREE.Color('#9FB8FF') } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }))
    const veil = new THREE.Mesh(veilGeo, veilMat)
    veil.rotation.y = Math.PI / 2
    scene.add(veil)

    // Partículas entre ambos mundos
    const N = reduced ? 500 : 1200
    const pos = new Float32Array(N * 3)
    const phase = new Float32Array(N)
    const speed = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const r = Math.sqrt(Math.random()) * 2.3
      const a = Math.random() * Math.PI * 2
      pos[i * 3] = (Math.random() - 0.5) * 0.4
      pos[i * 3 + 1] = Math.cos(a) * r
      pos[i * 3 + 2] = Math.sin(a) * r
      phase[i] = Math.random() * 6.28
      speed[i] = 0.3 + Math.random() * 0.9
    }
    const dustGeo = track(new THREE.BufferGeometry())
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1))
    dustGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1))
    const dustMat = track(new THREE.ShaderMaterial({ vertexShader: DUST_VERT, fragmentShader: DUST_FRAG, uniforms: { uTime: { value: 0 }, uIntensity: { value: 0 }, uCollapse: { value: 0 }, uPx: { value: dpr * 1.6 }, uColor: { value: new THREE.Color('#D8C8FF') } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
    scene.add(new THREE.Points(dustGeo, dustMat))

    // Estrellas de fondo
    const S = 500
    const sp = new Float32Array(S * 3)
    for (let i = 0; i < S; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 60
      sp[i * 3 + 1] = (Math.random() - 0.5) * 34
      sp[i * 3 + 2] = -12 - Math.random() * 20
    }
    const starGeo = track(new THREE.BufferGeometry())
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const starMat = track(new THREE.PointsMaterial({ color: 0xbfc8ff, size: 0.06, transparent: true, opacity: 0.7, depthWrite: false }))
    scene.add(new THREE.Points(starGeo, starMat))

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

    let time = 0
    let colA = ctl.colorA
    let colB = ctl.colorB
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      if (ctl.colorA !== colA) {
        colA = ctl.colorA
        A.mat.emissive.set(colA)
        A.fieldMat.uniforms.uColor.value.set(colA)
      }
      if (ctl.colorB !== colB) {
        colB = ctl.colorB
        B.mat.emissive.set(colB)
        B.fieldMat.uniforms.uColor.value.set(colB)
      }
      const p = Math.min(1, Math.max(0, ctl.proximity))
      const c = Math.min(1, Math.max(0, ctl.collapse))
      const k = Math.min(1, Math.max(0, ctl.intensity))
      let half = 3.1 - p * 2.0
      half = half * (1 - c * 0.75)
      A.group.position.x = -half
      B.group.position.x = half
      A.mesh.rotation.y += dt * 0.12
      B.mesh.rotation.y -= dt * 0.1
      const heat = Math.max(0, p - 0.6) * 1.2 + c
      A.mat.emissiveIntensity = 0.18 + heat * 0.6
      B.mat.emissiveIntensity = 0.18 + heat * 0.6
      const wob = c > 0 ? 1 - c * 0.35 + Math.sin(time * 9) * 0.02 * c : 1
      A.group.scale.setScalar(wob)
      B.group.scale.setScalar(wob)
      A.fieldMat.uniforms.uAlpha.value = 0.9 + heat * 0.6
      B.fieldMat.uniforms.uAlpha.value = 0.9 + heat * 0.6
      veilMat.uniforms.uTime.value = time
      veilMat.uniforms.uDistort.value = k * (0.3 + p * 1.4)
      veilMat.uniforms.uErode.value = Math.min(1, Math.max(0, (p - 0.45) * 2.0) * (0.55 + k * 0.45) + c)
      veilMat.uniforms.uOpacity.value = 1 - c * 0.9
      dustMat.uniforms.uTime.value = time
      dustMat.uniforms.uIntensity.value = k * (0.3 + p * 0.9)
      dustMat.uniforms.uCollapse.value = c
      rim.intensity = 2 + heat * 14
      // Cámara: órbita lenta y un temblor muy leve en el contacto (sin mareo).
      const jitter = reduced ? 0 : Math.max(0, p - 0.82) * 0.03 * k
      camera.position.x = Math.sin(time * 0.06) * 1.2 + (Math.random() - 0.5) * jitter
      camera.position.y = 1.4 + (Math.random() - 0.5) * jitter
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [ctl])
  return <div ref={hostRef} className={className} />
}
