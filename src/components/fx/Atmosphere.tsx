import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { atmosphere } from '../../engine/atmosphere'
import { settings } from '../../engine/settings'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import type { AtmosphereMode } from '../../types/presentation'

/* ═══════════════════════════════════════════════════════════════
   Atmósfera global (Three.js)
   Un solo lienzo WebGL persistente para toda la experiencia:
   - Niebla procedural (fbm) con iluminación ambiental.
   - Partículas con profundidad real (brasas, polvo, chispas, estrellas).
   Cambia de modo interpolando uniformes: nunca se recrea el contexto.
   ═══════════════════════════════════════════════════════════════ */

interface ModeParams {
  vel: [number, number, number]
  sway: number
  twinkle: number
  size: number
}

const MODES: Record<AtmosphereMode, ModeParams> = {
  embers: { vel: [0.12, 0.85, 0], sway: 0.55, twinkle: 0.45, size: 1.35 },
  tva: { vel: [0.04, 0.12, 0], sway: 0.18, twinkle: 0.25, size: 1.05 },
  electric: { vel: [2.4, 0.08, 0], sway: 0.12, twinkle: 0.95, size: 0.9 },
  cosmic: { vel: [0, 0, 0.55], sway: 0.04, twinkle: 0.9, size: 0.75 },
  doom: { vel: [0.04, 0.32, 0], sway: 0.4, twinkle: 0.4, size: 1.2 },
}

const BOX = new THREE.Vector3(28, 17, 22)

const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uSway;
  uniform float uTwinkle;
  uniform vec3 uOffset;
  uniform vec3 uBox;
  attribute float aSeed;
  attribute float aScale;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    vec3 p = position + uOffset * (0.6 + aSeed * 0.8);
    p.x += sin(uTime * 0.35 + aSeed * 40.0) * uSway;
    p.y += cos(uTime * 0.27 + aSeed * 23.0) * uSway * 0.4;
    vec3 q = mod(p + uBox * 0.5, uBox) - uBox * 0.5;
    vec3 edge = smoothstep(uBox * 0.5, uBox * 0.5 - 2.0, abs(q));
    q.z -= 7.0;

    vec4 mv = modelViewMatrix * vec4(q, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio * (14.0 / -mv.z);

    float tw = mix(1.0, 0.35 + 0.65 * abs(sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 90.0)), uTwinkle);
    vAlpha = edge.x * edge.y * edge.z * tw;
    vSeed = aSeed;
  }
`

const particleFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uIntensity;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = pow(smoothstep(0.5, 0.0, d), 2.2);
    vec3 col = mix(uColorA, uColorB, step(0.72, vSeed));
    gl_FragColor = vec4(col, core * vAlpha * uIntensity);
  }
`

const fogVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fogFragment = /* glsl */ `
  uniform float uTime;
  uniform float uFog;
  uniform float uIntensity;
  uniform float uEnergy;
  uniform float uAspect;
  uniform vec3 uBase;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vec2(vUv.x * uAspect, vUv.y) * 2.4;
    float t = uTime * 0.035;
    float warp = fbm(p * 0.7 + vec2(-t, t * 0.4));
    float n = fbm(p + vec2(t, -t * 0.5) + warp * 1.1);

    float ground = smoothstep(0.95, 0.0, vUv.y);
    float fog = smoothstep(0.25, 0.95, n) * (0.3 + 0.7 * ground);

    vec2 c = vec2((vUv.x - 0.5) * uAspect, vUv.y - 0.52);
    float light = exp(-dot(c, c) * 3.2);

    vec3 col = uBase;
    col += uColorA * fog * 0.55 * uFog * (1.0 + uEnergy * 1.4);
    col += uColorB * light * (0.12 + 0.1 * n) * (1.0 + uEnergy * 3.0);
    gl_FragColor = vec4(col * uIntensity, 1.0);
  }
`

const damp = (current: number, target: number, rate: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-rate * dt))

export function Atmosphere() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    } catch {
      console.warn('[atmósfera] WebGL no disponible; se usa solo el fondo CSS.')
      return
    }

    const reduced = prefersReducedMotion()
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x000000, 1)
    host.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
    camera.position.set(0, 0, 6)

    /* Niebla: quad a pantalla completa dibujado primero. */
    const initial = atmosphere.get()
    const fogUniforms = {
      uTime: { value: 0 },
      uFog: { value: initial.fog },
      uIntensity: { value: 0 },
      uEnergy: { value: 0 },
      uAspect: { value: 16 / 9 },
      uBase: { value: new THREE.Color(initial.palette.base) },
      uColorA: { value: new THREE.Color(initial.palette.primary) },
      uColorB: { value: new THREE.Color(initial.palette.glow) },
    }
    const fogMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: fogUniforms,
        vertexShader: fogVertex,
        fragmentShader: fogFragment,
        depthTest: false,
        depthWrite: false,
      }),
    )
    fogMesh.frustumCulled = false
    fogMesh.renderOrder = -1
    scene.add(fogMesh)

    /* Partículas */
    const count = reduced ? 450 : 1300
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const scales = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * BOX.x
      positions[i * 3 + 1] = (Math.random() - 0.5) * BOX.y
      positions[i * 3 + 2] = (Math.random() - 0.5) * BOX.z
      seeds[i] = Math.random()
      scales[i] = 0.4 + Math.pow(Math.random(), 3) * 2.4
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))

    const mode0 = MODES[initial.mode]
    const pUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uSize: { value: mode0.size * 9 },
      uSway: { value: mode0.sway },
      uTwinkle: { value: mode0.twinkle },
      uOffset: { value: new THREE.Vector3() },
      uBox: { value: BOX },
      uIntensity: { value: 0 },
      uColorA: { value: new THREE.Color(initial.palette.glow) },
      uColorB: { value: new THREE.Color(initial.palette.accent) },
    }
    const points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: pUniforms,
        vertexShader: particleVertex,
        fragmentShader: particleFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    points.frustumCulled = false
    scene.add(points)

    /* Estado interpolado */
    const vel = new THREE.Vector3(...mode0.vel)
    const target = {
      base: new THREE.Color(),
      primary: new THREE.Color(),
      glow: new THREE.Color(),
      accent: new THREE.Color(),
    }
    const mouse = new THREE.Vector2()
    const mouseTarget = new THREE.Vector2()

    const resize = () => {
      const w = host.clientWidth || window.innerWidth
      const h = host.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      fogUniforms.uAspect.value = w / h
      renderer.render(scene, camera)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const onPointer = (e: PointerEvent) => {
      mouseTarget.set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const timeScale = reduced ? 0.12 : 1
    let time = 0
    let energy = 0
    let last = performance.now()
    let raf = 0

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      if (settings.get().paused) return

      const s = atmosphere.get()
      const m = MODES[s.mode]
      time += dt * timeScale

      // Interpolación hacia el estado objetivo
      const k = 1 - Math.exp(-1.6 * dt)
      target.base.set(s.palette.base)
      target.primary.set(s.palette.primary)
      target.glow.set(s.palette.glow)
      target.accent.set(s.palette.accent)
      fogUniforms.uBase.value.lerp(target.base, k)
      fogUniforms.uColorA.value.lerp(target.primary, k)
      fogUniforms.uColorB.value.lerp(target.glow, k)
      pUniforms.uColorA.value.lerp(target.glow, k)
      pUniforms.uColorB.value.lerp(target.accent, k)

      energy = damp(energy, s.energy, 2.5, dt)
      fogUniforms.uEnergy.value = energy
      fogUniforms.uIntensity.value = damp(fogUniforms.uIntensity.value, s.intensity, 0.9, dt)
      pUniforms.uIntensity.value = damp(pUniforms.uIntensity.value, s.intensity * (1 + energy * 1.3), 0.7, dt)
      fogUniforms.uFog.value = damp(fogUniforms.uFog.value, s.fog, 1.2, dt)
      pUniforms.uSize.value = damp(pUniforms.uSize.value, m.size * 9 * (1 + energy * 0.8), 1.5, dt)
      pUniforms.uSway.value = damp(pUniforms.uSway.value, m.sway * (1 + energy * 1.5), 1.5, dt)
      pUniforms.uTwinkle.value = damp(pUniforms.uTwinkle.value, m.twinkle, 1.5, dt)
      vel.set(damp(vel.x, m.vel[0], 1.2, dt), damp(vel.y, m.vel[1], 1.2, dt), damp(vel.z, m.vel[2], 1.2, dt))

      // Integración de la deriva (evita saltos al cambiar de velocidad)
      pUniforms.uOffset.value.addScaledVector(vel, dt * timeScale * (1 + energy * 4))
      pUniforms.uTime.value = time
      fogUniforms.uTime.value = time

      // Paralaje sutil con el ratón (profundidad)
      if (!reduced) {
        mouse.lerp(mouseTarget, 1 - Math.exp(-2 * dt))
        camera.position.x = mouse.x * 0.8
        camera.position.y = -mouse.y * 0.5
        camera.lookAt(0, 0, -7)
      }

      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      geometry.dispose()
      ;(points.material as THREE.Material).dispose()
      fogMesh.geometry.dispose()
      ;(fogMesh.material as THREE.Material).dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} aria-hidden className="pointer-events-none fixed inset-0 bg-doom-black" />
}
