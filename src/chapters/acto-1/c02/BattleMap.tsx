import { gsap } from 'gsap'
import { useEffect, useLayoutEffect, useRef, type MutableRefObject } from 'react'
import { audio } from '../../../engine/audio'
import { settings } from '../../../engine/settings'
import { prefersReducedMotion } from '../../../hooks/useReducedMotion'
import { HERO_POS, TOWER, WORLD } from './battleData'
import { drawCity, THETA } from './cityMap'
import type { HeroId } from './heroData'

/* ═══════════════════════════════════════════════════════════════
   Mapa táctico de Manhattan (Canvas 2D, coordenadas de mundo
   1312×1000). Simula Chitauri, Leviatanes, el portal y las
   maniobras de cada Avenger. Se controla con `apiRef`.
   ═══════════════════════════════════════════════════════════════ */

export interface BattleStats {
  kills: number
  units: number
  leviathans: number
  leviathansDown: number
}

export interface BattleApi {
  /** 0 = portal + Chitauri · 1 = Leviatanes */
  phase(n: number): void
  act(id: HeroId): void
}

type Vec = { x: number; y: number }

interface Unit {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  dead: boolean
  speed: number
}

interface Lev {
  a: number
  b: number
  w: number
  ph: number
  rot: number
  born: number
  dying: number
}

type Fx =
  | { k: 'bolt'; a: Vec; b: Vec; t0: number; dur: number; color: string; w: number }
  | { k: 'ring'; c: Vec; r: number; t0: number; dur: number; color: string; kill: boolean }
  | { k: 'burst'; c: Vec; t0: number; dur: number; color: string; size: number }
  | { k: 'trail'; pts: Vec[]; t0: number; dur: number; hold: number; color: string; kill: number; dashed?: boolean }
  | { k: 'line'; a: Vec; b: Vec; t0: number; dur: number; color: string; w: number; dashed?: boolean }
  | { k: 'zone'; c: Vec; r: number; t0: number; dur: number; color: string }
  | { k: 'pulse'; c: Vec; t0: number; dur: number; color: string }


const dist = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeOut = (t: number) => 1 - (1 - t) ** 3

function spline(pts: Vec[], n = 20): Vec[] {
  const out: Vec[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(i + 2, pts.length - 1)]
    for (let k = 0; k < n; k++) {
      const t = k / n
      const t2 = t * t
      const t3 = t2 * t
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) })
    }
  }
  out.push(pts[pts.length - 1])
  return out
}

export function BattleMap({ apiRef, onStats }: { apiRef: MutableRefObject<BattleApi | null>; onStats?: (s: BattleStats) => void }) {
  const host = useRef<HTMLDivElement>(null)
  const statsCb = useRef(onStats)
  useEffect(() => {
    statsCb.current = onStats
  }, [onStats])

  // useLayoutEffect: la API debe existir antes de que la escena (padre) la use al montarse
  useLayoutEffect(() => {
    const el = host.current
    if (!el) return
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    el.appendChild(canvas)
    const ctx = canvas.getContext('2d')
    const city = document.createElement('canvas')
    const cityCtx = city.getContext('2d')
    if (!ctx || !cityCtx) return
    const reduced = prefersReducedMotion()
    const MAX_UNITS = reduced ? 50 : 110

    let w = 1
    let h = 1
    let dpr = 1
    let s = 1
    let ox = 0
    let oy = 0
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = el.clientWidth || 1
      h = el.clientHeight || 1
      canvas.width = city.width = Math.round(w * dpr)
      canvas.height = city.height = Math.round(h * dpr)
      s = Math.min(w / WORLD.w, h / WORLD.h)
      ox = (w - WORLD.w * s) / 2
      oy = (h - WORLD.h * s) / 2
      cityCtx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy)
      drawCity(cityCtx)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    // ── Estado de la simulación ─────────────────────────────
    let time = 0
    let phase = -1
    let bootAt = -1
    let portalAt = -1
    let flickerAt = -100
    let spawnAcc = 0
    let kills = 0
    let levDown = 0
    let statsAcc = 0
    let units: Unit[] = []
    const levs: Lev[] = [
      { a: 380, b: 200, w: 0.24, ph: 0, rot: -0.5, born: Infinity, dying: -1 },
      { a: 320, b: 250, w: 0.2, ph: 2.1, rot: 0.7, born: Infinity, dying: -1 },
      { a: 430, b: 160, w: 0.17, ph: 4.2, rot: -1.2, born: Infinity, dying: -1 },
    ]
    let fx: Fx[] = []
    const events: { at: number; fn: () => void }[] = []
    const later = (delay: number, fn: () => void) => events.push({ at: time + delay, fn })

    const randomTarget = (): Vec => {
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * Math.PI * 2
        const r = 120 + Math.random() * 360
        const p = { x: TOWER.x + Math.cos(a) * r, y: TOWER.y + Math.sin(a) * r * 0.85 }
        if (p.x > 40 && p.x < WORLD.w - 40 && p.y > 40 && p.y < WORLD.h - 40) return p
      }
      return { ...TOWER }
    }
    const spawnUnit = () => {
      const a = Math.random() * Math.PI * 2
      const t = randomTarget()
      units.push({ x: TOWER.x + Math.cos(a) * 60, y: TOWER.y + Math.sin(a) * 60, vx: Math.cos(a) * 80, vy: Math.sin(a) * 80, tx: t.x, ty: t.y, dead: false, speed: 70 + Math.random() * 60 })
    }
    const killUnit = (u: Unit) => {
      if (u.dead) return
      u.dead = true
      kills++
      fx.push({ k: 'burst', c: { x: u.x, y: u.y }, t0: time, dur: 0.6, color: '255,150,70', size: 20 })
    }
    const nearest = (p: Vec, maxR = Infinity): Unit | null => {
      let best: Unit | null = null
      let bd = maxR
      for (const u of units) {
        if (u.dead) continue
        const d = dist(p, u)
        if (d < bd) {
          bd = d
          best = u
        }
      }
      return best
    }
    const levPath = (L: Lev, t: number): Vec => {
      const a = L.w * t + L.ph
      const lx = L.a * Math.sin(a)
      const ly = L.b * Math.sin(2 * a) * 0.9
      return { x: TOWER.x + lx * Math.cos(L.rot) - ly * Math.sin(L.rot), y: TOWER.y + lx * Math.sin(L.rot) + ly * Math.cos(L.rot) }
    }
    const levSegment = (L: Lev, k: number, now: number): Vec | null => {
      const tt = now - k * 0.2
      if (tt < L.born) return null
      const p = levPath(L, tt)
      const e = easeOut(clamp01((tt - L.born) / 3))
      return { x: TOWER.x + (p.x - TOWER.x) * e, y: TOWER.y + (p.y - TOWER.y) * e }
    }
    const levAlive = (L: Lev) => L.born <= time && L.dying < 0

    // ── Maniobras ───────────────────────────────────────────
    const actions: Record<HeroId, () => void> = {
      'iron-man': () => {
        const P = HERO_POS['iron-man']
        const pts = spline([P, { x: 700, y: 300 }, { x: 860, y: 420 }, { x: 820, y: 640 }, { x: 640, y: 740 }, { x: 430, y: 660 }, { x: 360, y: 480 }, P], 18)
        fx.push({ k: 'trail', pts, t0: time, dur: 3.4, hold: 0.8, color: '224,164,43', kill: 46 })
        audio.sfx('whoosh')
        later(1.6, () => audio.sfx('whoosh'))
      },
      cap: () => {
        const P = HERO_POS.cap
        fx.push({ k: 'zone', c: P, r: 130, t0: time, dur: 4.6, color: '91,140,255' })
        ;(['iron-man', 'thor', 'hulk', 'widow', 'hawkeye'] as HeroId[]).forEach((id, i) =>
          later(0.3 + i * 0.22, () => {
            fx.push({ k: 'line', a: P, b: HERO_POS[id], t0: time, dur: 3.4, color: '140,180,255', w: 2, dashed: true })
            fx.push({ k: 'pulse', c: HERO_POS[id], t0: time, dur: 1.2, color: '140,180,255' })
            audio.sfx('select')
          }),
        )
        for (let i = 0; i < 7; i++)
          later(1.6 + i * 0.3, () => {
            const u = nearest(P, 220)
            if (u) {
              fx.push({ k: 'line', a: P, b: { x: u.x, y: u.y }, t0: time, dur: 0.25, color: '200,220,255', w: 3 })
              killUnit(u)
            }
          })
      },
      thor: () => {
        const P = HERO_POS.thor
        for (let i = 0; i < 12; i++)
          later(i * 0.16, () => {
            const u = nearest(P, 560)
            if (!u) return
            fx.push({ k: 'bolt', a: P, b: { x: u.x, y: u.y }, t0: time, dur: 0.35, color: '207,232,255', w: 2.4 })
            killUnit(u)
            if (i % 3 === 0) audio.sfx('thunder')
          })
        later(2.2, () => {
          fx.push({ k: 'bolt', a: P, b: TOWER, t0: time, dur: 0.7, color: '230,245,255', w: 5 })
          fx.push({ k: 'ring', c: TOWER, r: 170, t0: time, dur: 0.9, color: '180,220,255', kill: true })
          flickerAt = time
          audio.sfx('impact')
        })
      },
      hulk: () => {
        const P = HERO_POS.hulk
        fx.push({ k: 'ring', c: P, r: 170, t0: time, dur: 0.9, color: '124,255,79', kill: true })
        audio.sfx('impact')
        later(0.8, () => {
          let target: Lev | null = null
          let head: Vec | null = null
          let bd = Infinity
          for (const L of levs) {
            if (!levAlive(L)) continue
            const hp = levSegment(L, 0, time)
            if (hp && dist(hp, P) < bd) {
              bd = dist(hp, P)
              target = L
              head = hp
            }
          }
          if (!target || !head) return
          const L = target
          fx.push({ k: 'trail', pts: spline([P, { x: (P.x + head.x) / 2, y: Math.min(P.y, head.y) - 80 }, head], 16), t0: time, dur: 0.45, hold: 0.4, color: '124,255,79', kill: 0 })
          later(0.45, () => {
            L.dying = time
            levDown++
            audio.sfx('thunder')
            fx.push({ k: 'ring', c: head!, r: 110, t0: time, dur: 0.7, color: '124,255,79', kill: true })
            for (let k = 0; k < 16; k += 3) {
              const sp = levSegment(L, k, time)
              if (sp) later(k * 0.05, () => fx.push({ k: 'burst', c: sp, t0: time, dur: 0.9, color: '255,170,80', size: 40 }))
            }
          })
        })
      },
      widow: () => {
        const P = HERO_POS.widow
        const pts = spline([P, { x: 470, y: 470 }, { x: 560, y: 430 }, { x: 620, y: 490 }, TOWER], 18)
        fx.push({ k: 'trail', pts, t0: time, dur: 2.2, hold: 2.4, color: '255,90,95', kill: 26, dashed: true })
        audio.sfx('whoosh')
        later(2.25, () => {
          fx.push({ k: 'pulse', c: TOWER, t0: time, dur: 2.4, color: '79,184,255' })
          flickerAt = time
          audio.sfx('reveal')
        })
      },
      hawkeye: () => {
        const P = HERO_POS.hawkeye
        fx.push({ k: 'zone', c: P, r: 70, t0: time, dur: 3.6, color: '180,140,255' })
        for (let i = 0; i < 9; i++)
          later(0.2 + i * 0.3, () => {
            const u = nearest(P, 520)
            if (!u) return
            fx.push({ k: 'line', a: P, b: { x: u.x, y: u.y }, t0: time, dur: 0.3, color: '200,170,255', w: 1.6 })
            killUnit(u)
            if (i % 2 === 0) audio.sfx('hover')
          })
      },
    }

    apiRef.current = {
      phase(n) {
        if (n <= phase) return
        if (phase < 0) {
          bootAt = time
          portalAt = time + 1.4
        }
        if (n >= 1 && phase < 1) levs.forEach((L, i) => (L.born = time + 0.4 + i * 1.6))
        phase = n
      },
      act(id) {
        actions[id]()
      },
    }

    // ── Bucle ───────────────────────────────────────────────
    const tick = (_t: number, deltaMs: number) => {
      if (settings.get().paused) return
      const dt = Math.min(deltaMs / 1000, 0.05)
      time += dt

      for (let i = events.length - 1; i >= 0; i--) {
        if (events[i].at <= time) {
          const e = events.splice(i, 1)[0]
          e.fn()
        }
      }

      // Generación de Chitauri
      const portalOpen = portalAt >= 0 ? easeOut(clamp01((time - portalAt) / 1.6)) : 0
      if (portalOpen > 0.6) {
        spawnAcc += dt
        const alive = units.length
        while (spawnAcc > 0.07 && alive < MAX_UNITS) {
          spawnAcc -= 0.07
          spawnUnit()
          if (units.length >= MAX_UNITS) break
        }
        if (spawnAcc > 0.07) spawnAcc = 0
      }
      // Movimiento
      for (const u of units) {
        const dx = u.tx - u.x
        const dy = u.ty - u.y
        const d = Math.hypot(dx, dy) || 1
        if (d < 30) {
          const t = randomTarget()
          u.tx = t.x
          u.ty = t.y
        }
        u.vx += ((dx / d) * u.speed - u.vx) * dt * 1.6
        u.vy += ((dy / d) * u.speed - u.vy) * dt * 1.6
        u.x += u.vx * dt
        u.y += u.vy * dt
      }
      // Leviatanes que respawnean
      for (const L of levs) {
        if (L.dying >= 0 && time - L.dying > 1.8) {
          L.dying = -1
          L.born = time + 6
        }
      }

      // ── Dibujo ───────────────────────────────────────────
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (bootAt < 0) return
      const scan = clamp01((time - bootAt) / 1.6)
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, 0, canvas.width, canvas.height * scan)
      ctx.clip()
      ctx.drawImage(city, 0, 0)
      ctx.restore()

      ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy)
      if (scan < 1) {
        const y = WORLD.h * scan
        const g = ctx.createLinearGradient(0, y - 40, 0, y)
        g.addColorStop(0, 'rgba(143,184,255,0)')
        g.addColorStop(1, 'rgba(143,184,255,0.5)')
        ctx.fillStyle = g
        ctx.fillRect(0, y - 40, WORLD.w, 40)
      }

      ctx.globalCompositeOperation = 'lighter'
      // Torre Stark
      if (scan > 0.5) {
        ctx.save()
        ctx.translate(TOWER.x, TOWER.y)
        ctx.rotate(THETA)
        ctx.fillStyle = 'rgba(220,240,255,0.9)'
        ctx.shadowColor = '#8FB8FF'
        ctx.shadowBlur = 20
        ctx.fillRect(-11, -11, 22, 22)
        ctx.restore()
        ctx.shadowBlur = 0
      }

      // Portal
      if (portalOpen > 0) {
        const flick = time - flickerAt < 2.4 ? 1 + Math.sin((time - flickerAt) * 30) * 0.12 * (1 - (time - flickerAt) / 2.4) : 1
        const R = 78 * portalOpen * flick
        const g = ctx.createRadialGradient(TOWER.x, TOWER.y, R * 0.2, TOWER.x, TOWER.y, R * 1.6)
        g.addColorStop(0, 'rgba(120,190,255,0.0)')
        g.addColorStop(0.55, 'rgba(90,170,255,0.35)')
        g.addColorStop(1, 'rgba(40,80,200,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(TOWER.x, TOWER.y, R * 1.6, 0, Math.PI * 2)
        ctx.fill()
        ctx.lineWidth = 2
        for (let i = 0; i < 4; i++) {
          const a0 = time * (1.4 + i * 0.3) + i * 1.7
          ctx.strokeStyle = `rgba(170,220,255,${0.55 - i * 0.1})`
          ctx.beginPath()
          ctx.arc(TOWER.x, TOWER.y, R * (0.6 + i * 0.13), a0, a0 + 2.2)
          ctx.stroke()
        }
        ctx.strokeStyle = 'rgba(210,240,255,0.85)'
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(TOWER.x, TOWER.y, R, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Leviatanes
      ctx.globalCompositeOperation = 'source-over'
      for (const L of levs) {
        if (L.born > time) continue
        const dying = L.dying >= 0 ? clamp01((time - L.dying) / 1.6) : 0
        const now = L.dying >= 0 ? L.dying : time
        const segs: Vec[] = []
        for (let k = 0; k < 18; k++) {
          const p = levSegment(L, k, now)
          if (!p) break
          segs.push(p)
        }
        ctx.globalAlpha = 1 - dying
        for (let k = segs.length - 1; k >= 0; k--) {
          const p = segs[k]
          const r = (17 - k * 0.6) * (1 - dying * 0.4)
          ctx.fillStyle = k === 0 ? '#2C3B44' : '#1A262E'
          ctx.strokeStyle = k === 0 ? 'rgba(255,170,90,0.95)' : 'rgba(140,230,210,0.7)'
          ctx.lineWidth = 2
          ctx.shadowColor = 'rgba(120,230,210,0.6)'
          ctx.shadowBlur = 10
          ctx.beginPath()
          ctx.arc(p.x, p.y + dying * k * 3, r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        }
        if (segs[0] && segs[1] && !dying) {
          // Fauces brillantes
          const hd = segs[0]
          const ang = Math.atan2(hd.y - segs[1].y, hd.x - segs[1].x)
          ctx.fillStyle = 'rgba(255,170,80,0.9)'
          ctx.beginPath()
          ctx.arc(hd.x + Math.cos(ang) * 12, hd.y + Math.sin(ang) * 12, 5, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
      }

      // Chitauri
      ctx.globalCompositeOperation = 'lighter'
      ctx.strokeStyle = 'rgba(255,90,70,0.25)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (const u of units) {
        ctx.moveTo(u.x, u.y)
        ctx.lineTo(u.x - u.vx * 0.12, u.y - u.vy * 0.12)
      }
      ctx.stroke()
      ctx.fillStyle = '#FF5A4F'
      for (const u of units) {
        const a = Math.atan2(u.vy, u.vx)
        const c = Math.cos(a)
        const sn = Math.sin(a)
        ctx.beginPath()
        ctx.moveTo(u.x + c * 8, u.y + sn * 8)
        ctx.lineTo(u.x - c * 5 - sn * 5, u.y - sn * 5 + c * 5)
        ctx.lineTo(u.x - c * 2, u.y - sn * 2)
        ctx.lineTo(u.x - c * 5 + sn * 5, u.y - sn * 5 - c * 5)
        ctx.closePath()
        ctx.fill()
      }

      // Efectos
      const keep: Fx[] = []
      for (const f of fx) {
        const age = time - f.t0
        const life = f.k === 'trail' ? f.dur + f.hold : f.dur
        if (age > life) continue
        keep.push(f)
        const p = clamp01(age / f.dur)
        switch (f.k) {
          case 'bolt': {
            ctx.strokeStyle = `rgba(${f.color},${1 - p})`
            ctx.lineWidth = f.w
            ctx.shadowColor = `rgba(${f.color},1)`
            ctx.shadowBlur = 14
            ctx.beginPath()
            ctx.moveTo(f.a.x, f.a.y)
            const n = 7
            for (let i = 1; i < n; i++) {
              const t = i / n
              const j = (reduced ? 4 : 14) * (Math.random() - 0.5) * 2
              ctx.lineTo(f.a.x + (f.b.x - f.a.x) * t + j, f.a.y + (f.b.y - f.a.y) * t + j)
            }
            ctx.lineTo(f.b.x, f.b.y)
            ctx.stroke()
            ctx.shadowBlur = 0
            break
          }
          case 'ring': {
            const r = f.r * easeOut(p)
            ctx.strokeStyle = `rgba(${f.color},${1 - p})`
            ctx.lineWidth = 4 * (1 - p) + 1
            ctx.beginPath()
            ctx.arc(f.c.x, f.c.y, r, 0, Math.PI * 2)
            ctx.stroke()
            if (f.kill) for (const u of units) if (!u.dead && dist(u, f.c) < r) killUnit(u)
            break
          }
          case 'burst': {
            const g = ctx.createRadialGradient(f.c.x, f.c.y, 0, f.c.x, f.c.y, f.size * (0.4 + p))
            g.addColorStop(0, `rgba(255,240,200,${1 - p})`)
            g.addColorStop(0.4, `rgba(${f.color},${0.8 * (1 - p)})`)
            g.addColorStop(1, `rgba(${f.color},0)`)
            ctx.fillStyle = g
            ctx.beginPath()
            ctx.arc(f.c.x, f.c.y, f.size * (0.4 + p), 0, Math.PI * 2)
            ctx.fill()
            break
          }
          case 'trail': {
            const fade = age > f.dur ? 1 - (age - f.dur) / f.hold : 1
            const headI = Math.floor(p * (f.pts.length - 1))
            ctx.strokeStyle = `rgba(${f.color},${0.85 * fade})`
            ctx.lineWidth = 3
            ctx.setLineDash(f.dashed ? [10, 8] : [])
            ctx.shadowColor = `rgba(${f.color},1)`
            ctx.shadowBlur = 12
            ctx.beginPath()
            ctx.moveTo(f.pts[0].x, f.pts[0].y)
            for (let i = 1; i <= headI; i++) ctx.lineTo(f.pts[i].x, f.pts[i].y)
            ctx.stroke()
            ctx.setLineDash([])
            const hd = f.pts[headI]
            if (age <= f.dur) {
              ctx.fillStyle = `rgba(${f.color},1)`
              ctx.beginPath()
              ctx.arc(hd.x, hd.y, 7, 0, Math.PI * 2)
              ctx.fill()
              if (f.kill > 0) for (const u of units) if (!u.dead && dist(u, hd) < f.kill) killUnit(u)
            }
            ctx.shadowBlur = 0
            break
          }
          case 'line': {
            ctx.strokeStyle = `rgba(${f.color},${1 - p * p})`
            ctx.lineWidth = f.w
            ctx.setLineDash(f.dashed ? [8, 8] : [])
            ctx.lineDashOffset = -time * 40
            ctx.beginPath()
            ctx.moveTo(f.a.x, f.a.y)
            ctx.lineTo(f.b.x, f.b.y)
            ctx.stroke()
            ctx.setLineDash([])
            break
          }
          case 'zone': {
            const a = Math.min(1, age * 3) * (1 - clamp01((age - f.dur + 0.6) / 0.6))
            ctx.fillStyle = `rgba(${f.color},${0.1 * a})`
            ctx.strokeStyle = `rgba(${f.color},${0.8 * a})`
            ctx.lineWidth = 2
            ctx.setLineDash([12, 8])
            ctx.lineDashOffset = -time * 30
            ctx.beginPath()
            for (let i = 0; i <= 6; i++) {
              const ang = (i / 6) * Math.PI * 2 + Math.PI / 6
              ctx.lineTo(f.c.x + Math.cos(ang) * f.r, f.c.y + Math.sin(ang) * f.r)
            }
            ctx.fill()
            ctx.stroke()
            ctx.setLineDash([])
            break
          }
          case 'pulse': {
            for (let i = 0; i < 3; i++) {
              const q = (p * 1.5 + i / 3) % 1
              ctx.strokeStyle = `rgba(${f.color},${(1 - q) * (1 - p * 0.5)})`
              ctx.lineWidth = 2
              ctx.beginPath()
              ctx.arc(f.c.x, f.c.y, 20 + q * 70, 0, Math.PI * 2)
              ctx.stroke()
            }
            break
          }
        }
      }
      fx = keep
      units = units.filter((u) => !u.dead)
      ctx.globalCompositeOperation = 'source-over'

      statsAcc += dt
      if (statsAcc > 0.15) {
        statsAcc = 0
        statsCb.current?.({ kills, units: units.length, leviathans: levs.filter(levAlive).length, leviathansDown: levDown })
      }
    }
    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      canvas.remove()
      apiRef.current = null
    }
  }, [apiRef])

  return <div ref={host} className="absolute inset-0" />
}
