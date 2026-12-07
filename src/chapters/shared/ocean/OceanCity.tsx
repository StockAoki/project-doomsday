import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { makeGlow } from '../../acto-1/c03/canvasLoop'
import { webglAvailable } from '../loki/webgl'
import { createWaterCtl, OCEAN_ZONES, type OceanCtl } from './oceanModel'
import { WaterLayer } from './WaterLayer'

/* ═══════════════════════════════════════════════════════════════
   OceanCity · ciudad submarina en Three.js (reutilizable).
   Arquitectura escalonada de inspiración mesoamericana, rayos de
   luz, partículas, bancos de peces, cristales de vibranium, niebla
   de profundidad y una cámara que desciende desde la superficie y
   viaja entre zonas CONCEPTUALES (`ctl.zone`). Arrastrar = girar.
   · Renderer propio DPR ≤ 1.25; se pausa fuera de vista, con P o con
     la pestaña oculta; libera geometrías, materiales y contexto al
     desmontar. Alternativa 2D (WaterLayer) sin WebGL.
   Diseño propio de la presentación, no la ciudad de la película.
   ═══════════════════════════════════════════════════════════════ */

const SEA = 0x03232e

export function OceanCity({ ctl, className = '' }: { ctl: OceanCtl; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [failed] = useState(() => !webglAvailable())
  const [water] = useState(() => createWaterCtl({ light: 0.6 }))

  useEffect(() => {
    const host = hostRef.current
    if (!host || failed) return
    const reduced = prefersReducedMotion()
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(SEA, 1)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(SEA, 0.05)
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 150)
    const disposables: { dispose(): void }[] = []
    const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x)

    scene.add(new THREE.HemisphereLight(0xa8fff0, 0x021014, 1.3))
    const sun = new THREE.DirectionalLight(0xc8fff8, 1.6)
    sun.position.set(4, 30, 6)
    scene.add(sun)

    // Fondo marino con dunas
    const floorGeo = track(new THREE.PlaneGeometry(140, 140, 50, 50))
    const pos = floorGeo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 0.15) * 0.6 + Math.cos(pos.getY(i) * 0.12) * 0.5)
    floorGeo.computeVertexNormals()
    const floor = new THREE.Mesh(floorGeo, track(new THREE.MeshStandardMaterial({ color: 0x0c3f3c, roughness: 1 })))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.6
    scene.add(floor)

    // Arquitectura escalonada (diseño propio)
    const stone = track(new THREE.MeshStandardMaterial({ color: 0x3a7a70, roughness: 0.85, emissive: 0x05221e, emissiveIntensity: 0.6 }))
    const stoneDark = track(new THREE.MeshStandardMaterial({ color: 0x245a54, roughness: 0.9 }))
    const box = track(new THREE.BoxGeometry(1, 1, 1))
    const pyramid = (x: number, z: number, size: number, levels: number, mat = stone) => {
      for (let l = 0; l < levels; l++) {
        const s = size * (1 - l / (levels + 1))
        const m = new THREE.Mesh(box, mat)
        m.scale.set(s, 0.8, s)
        m.position.set(x, -0.2 + l * 0.8, z)
        scene.add(m)
      }
      const top = new THREE.Mesh(box, mat)
      top.scale.set(size * 0.25, 1, size * 0.25)
      top.position.set(x, -0.2 + levels * 0.8 + 0.1, z)
      scene.add(top)
    }
    pyramid(-6, -2, 6, 6)
    pyramid(-14, -9, 4.5, 5, stoneDark)
    pyramid(9, -12, 5, 5, stoneDark)
    pyramid(-3, -16, 3.5, 4, stoneDark)
    // Viviendas
    for (let i = 0; i < 16; i++) {
      const a = i * 0.9
      const r = 2 + (i % 4) * 1.2
      const m = new THREE.Mesh(box, i % 3 ? stoneDark : stone)
      const h = 0.6 + (i % 3) * 0.4
      m.scale.set(0.9 + (i % 2) * 0.5, h, 0.9)
      m.position.set(7 + Math.cos(a) * r, -0.6 + h / 2, 2 + Math.sin(a) * r)
      m.rotation.y = a
      scene.add(m)
    }
    // Arcos de vigilancia
    const arcGeo = track(new THREE.TorusGeometry(3, 0.25, 10, 40, Math.PI))
    for (let k = 0; k < 3; k++) {
      const arc = new THREE.Mesh(arcGeo, stone)
      arc.position.set(-1 + k * 1.5, 2 + k * 2.2, -6 - k * 2)
      arc.rotation.y = k * 0.4
      scene.add(arc)
    }

    // Cristales de vibranium
    const crystalMat = track(new THREE.MeshStandardMaterial({ color: 0x9ab0ff, emissive: 0x7a5aff, emissiveIntensity: 1.2, roughness: 0.2, metalness: 0.3 }))
    const crystalGeo = track(new THREE.OctahedronGeometry(0.5, 0))
    const crystals: THREE.Mesh[] = []
    for (let i = 0; i < 14; i++) {
      const c = new THREE.Mesh(crystalGeo, crystalMat)
      const a = i * 1.7
      c.position.set(1 + Math.cos(a) * (0.6 + (i % 4) * 0.5), -0.3 + (i % 3) * 0.3, -9 + Math.sin(a) * (0.6 + (i % 4) * 0.5))
      c.scale.set(0.6, 1.4 + (i % 3) * 0.6, 0.6)
      c.rotation.set(0.2 * (i % 3), a, 0.15)
      scene.add(c)
      crystals.push(c)
    }
    const vibLight = new THREE.PointLight(0x8a6aff, 12, 10)
    vibLight.position.set(1, 1.2, -9)
    scene.add(vibLight)

    // Rayos de luz
    const rayMat = track(new THREE.MeshBasicMaterial({ color: 0xbffff4, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }))
    const rayGeo = track(new THREE.CylinderGeometry(0.6, 3.2, 34, 16, 1, true))
    const rays = Array.from({ length: 7 }, (_, k) => {
      const r = new THREE.Mesh(rayGeo, rayMat)
      r.position.set(-14 + k * 5, 14, -6 + ((k * 7) % 9))
      r.rotation.z = 0.12
      scene.add(r)
      return r
    })

    // Partículas en suspensión
    const N = reduced ? 400 : 1200
    const pPos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 50
      pPos[i * 3 + 1] = Math.random() * 18
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    const pGeo = track(new THREE.BufferGeometry())
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const moteTex = track(new THREE.CanvasTexture(makeGlow('255,255,255', 64, 1)))
    const pMat = track(new THREE.PointsMaterial({ color: 0xcffff6, size: 0.12, map: moteTex, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }))
    const motes = new THREE.Points(pGeo, pMat)
    scene.add(motes)

    // Bancos de peces
    const FISH = reduced ? 18 : 48
    const fishGeo = track(new THREE.ConeGeometry(0.1, 0.45, 5))
    fishGeo.rotateZ(-Math.PI / 2)
    const fish = new THREE.InstancedMesh(fishGeo, track(new THREE.MeshStandardMaterial({ color: 0x8fd8d0, roughness: 0.6 })), FISH)
    scene.add(fish)
    const dummy = new THREE.Object3D()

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

    let drag: { x: number } | null = null
    let yaw = 0
    const onDown = (e: PointerEvent) => (drag = { x: e.clientX })
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      yaw = Math.max(-0.8, Math.min(0.8, yaw + (e.clientX - drag.x) * 0.004))
      drag = { x: e.clientX }
    }
    const onUp = () => (drag = null)
    const el = renderer.domElement
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)

    const camPos = new THREE.Vector3(0, 30, 24)
    const lookAt = new THREE.Vector3(0, 0, 0)
    const tPos = new THREE.Vector3()
    const tLook = new THREE.Vector3()
    const surface = new THREE.Vector3(0, 30, 24)
    let time = 0
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused || !visible || document.hidden) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt
      const z = OCEAN_ZONES[Math.max(0, Math.min(OCEAN_ZONES.length - 1, ctl.zone))]
      tPos.set(...z.cam)
      tPos.lerpVectors(surface, tPos, ctl.reveal)
      tLook.set(...z.look)
      // Giro manual alrededor del punto de interés
      const off = tPos.clone().sub(tLook)
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw)
      tPos.copy(tLook).add(off)
      const k = Math.min(1, dt * 1.4)
      camPos.lerp(tPos, k)
      lookAt.lerp(tLook, k)
      camera.position.copy(camPos)
      camera.position.y += Math.sin(time * 0.5) * 0.08
      camera.lookAt(lookAt)
      ;(scene.fog as THREE.FogExp2).density = 0.075 - ctl.reveal * 0.04
      rayMat.opacity = 0.055 * ctl.light
      rays.forEach((r, i) => (r.rotation.z = 0.12 + Math.sin(time * 0.3 + i) * 0.05))
      const p = pGeo.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < N; i++) {
        let y = p.getY(i) + dt * 0.12
        if (y > 18) y = 0
        p.setY(i, y)
      }
      p.needsUpdate = true
      for (let i = 0; i < FISH; i++) {
        const school = i % 3
        const c = [
          [-2, 4, 2],
          [6, 3, -4],
          [-8, 6, -10],
        ][school]
        const a = time * (0.25 + school * 0.08) + (i / FISH) * Math.PI * 2 * 0.35 + school * 2
        const r = 3 + (i % 5) * 0.25
        dummy.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 2 + i) * 0.3 + (i % 4) * 0.2, c[2] + Math.sin(a) * r)
        dummy.rotation.set(0, -a, 0)
        dummy.updateMatrix()
        fish.setMatrixAt(i, dummy.matrix)
      }
      fish.instanceMatrix.needsUpdate = true
      crystals.forEach((c, i) => (c.rotation.y += dt * (0.2 + (i % 3) * 0.1)))
      vibLight.intensity = 9 + Math.sin(time * 2) * 3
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
      fish.dispose()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [ctl, failed])

  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      {failed ? <WaterLayer ctl={water} className="absolute inset-0 h-full w-full" /> : <div ref={hostRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />}
      {failed && <p className="absolute left-[1cqw] top-[1cqh] font-mono text-[0.6cqw] uppercase tracking-[0.2em] text-white/40">Vista 2D (WebGL no disponible)</p>}
    </div>
  )
}
