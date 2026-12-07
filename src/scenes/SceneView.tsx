import { gsap } from 'gsap'
import { useLayoutEffect, useRef, type RefObject } from 'react'
import { metalSheen, revealBlock, sceneEnter } from '../animations/presets'
import { asset, hasAsset } from '../lib/asset'
import type { Block, BlockAnimation, Scene } from '../types/presentation'
import { AudioClip, Image, Video } from './blocks/MediaBlocks'
import { Quiz } from './blocks/QuizBlock'
import { Divider, Kicker, List, Quote, Stat, Text, Title, type Align } from './blocks/TextBlocks'
import { Timeline } from './blocks/TimelineBlock'
import { blockStep } from './sceneUtils'

/* ═══════════════════════════════════════════════════════════════
   SceneView — compone una escena y revela sus bloques por pasos.
   No conoce el teclado ni la navegación: solo recibe `step`.
   ═══════════════════════════════════════════════════════════════ */

const DEFAULT_ANIM: Partial<Record<Block['type'], BlockAnimation>> = {
  kicker: 'fade',
  title: 'mask',
  text: 'rise',
  quote: 'blur',
  list: 'rise',
  stat: 'scale',
  timeline: 'fade',
  image: 'blur',
  video: 'fade',
  audio: 'fade',
  quiz: 'rise',
  divider: 'scale',
  component: 'fade',
}

interface Props {
  scene: Scene
  step: number
  rootRef?: RefObject<HTMLDivElement | null>
}

export function SceneView({ scene, step, rootRef }: Props) {
  const localRef = useRef<HTMLDivElement>(null)
  const ref = rootRef ?? localRef
  const ctxRef = useRef<gsap.Context | null>(null)
  const prevStep = useRef(-1)
  const layout = scene.layout ?? 'center'

  // Contexto GSAP de la escena + animación de entrada
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const ctx = gsap.context(() => {
      sceneEnter(root, scene.transition)
    }, root)
    ctxRef.current = ctx
    return () => {
      ctx.revert()
      ctxRef.current = null
      prevStep.current = -1
    }
  }, [ref, scene.transition])

  // Revelación progresiva: anima los bloques cuyo paso acaba de alcanzarse
  useLayoutEffect(() => {
    const root = ref.current
    const ctx = ctxRef.current
    if (!root || !ctx) return
    const entering = prevStep.current < 0
    const from = prevStep.current
    ctx.add(() => {
      let order = 0
      root.querySelectorAll<HTMLElement>('[data-step]').forEach((el) => {
        const s = Number(el.dataset.step)
        if (s <= from || s > step) return
        const explicit = el.dataset.delay
        const delay = (entering ? 0.35 : 0.05) + (explicit !== undefined ? Number(explicit) : order * 0.12)
        revealBlock(el, el.dataset.anim as BlockAnimation, delay)
        el.querySelectorAll('.js-sheen').forEach((t) => metalSheen(t, { delay: delay + 0.6 }))
        order++
      })
    })
    prevStep.current = step
  }, [ref, step])

  const align: Align = layout === 'split' || layout === 'split-reverse' || layout === 'media' ? 'left' : 'center'
  const main = scene.blocks.filter((b) => (b.area ?? 'main') === 'main')
  const aside = scene.blocks.filter((b) => b.area === 'aside')

  const renderBlocks = (blocks: Block[], fill = false, layer = false) =>
    blocks.map((b, i) => {
      const active = blockStep(b) <= step
      return (
        <div
          key={i}
          data-step={blockStep(b)}
          data-anim={b.animation ?? DEFAULT_ANIM[b.type] ?? 'fade'}
          data-delay={b.delay}
          className={`reveal-block ${layer ? 'absolute inset-0' : fill ? 'h-full w-full' : ''} ${b.className ?? ''}`}
        >
          <BlockSwitch block={b} active={active} align={align} fill={fill} step={step} />
        </div>
      )
    })

  return (
    <div ref={ref} className="absolute inset-0 invisible" data-scene={scene.id}>
      <SceneBackdrop scene={scene} />

      {(layout === 'title' || layout === 'center') && (
        <div
          className={`relative flex h-full flex-col items-center justify-center px-[8cqw] py-[11cqh] text-center ${
            layout === 'title' ? 'gap-[3cqh]' : 'gap-[3.4cqh]'
          }`}
        >
          {renderBlocks(scene.blocks)}
        </div>
      )}

      {(layout === 'split' || layout === 'split-reverse') && (
        <div className="relative grid h-full grid-cols-[1.05fr_1fr] items-center gap-[5cqw] px-[7cqw] py-[12cqh]">
          <div className={`flex flex-col items-start gap-[2.8cqh] ${layout === 'split-reverse' ? 'order-2' : ''}`}>
            {renderBlocks(main)}
          </div>
          <div className="flex h-[64cqh] items-center">{renderBlocks(aside, true)}</div>
        </div>
      )}

      {layout === 'free' && <div className="absolute inset-0">{renderBlocks(scene.blocks, true, true)}</div>}

      {layout === 'media' && (
        <>
          <div className="absolute inset-0">{renderBlocks(aside, true)}</div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'linear-gradient(to top right, rgb(0 0 0 / 0.85), rgb(0 0 0 / 0.2) 55%, transparent)' }}
          />
          <div className="absolute bottom-[14cqh] left-[7cqw] flex max-w-[60cqw] flex-col items-start gap-[2.4cqh]">
            {renderBlocks(main)}
          </div>
        </>
      )}
    </div>
  )
}

function SceneBackdrop({ scene }: { scene: Scene }) {
  const bg = scene.background
  const image = hasAsset(bg?.image) ? bg?.image : undefined
  const video = hasAsset(bg?.video) ? bg?.video : undefined
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {image && (
        <img
          src={asset(image)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: bg?.position ?? 'center' }}
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      )}
      {video && (
        <video
          src={asset(video)}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      )}
      {(image || video) && <div className="absolute inset-0 bg-black" style={{ opacity: bg?.dim ?? 0.6 }} />}
      {/* luz del acto */}
      <div
        className="absolute left-1/2 top-1/2 h-[90cqh] w-[90cqw] -translate-x-1/2 -translate-y-1/2"
        style={{ background: 'radial-gradient(ellipse at center, color-mix(in oklab, var(--act-glow) 14%, transparent), transparent 62%)' }}
      />
    </div>
  )
}

function BlockSwitch({
  block,
  active,
  align,
  fill,
  step,
}: {
  block: Block
  active: boolean
  align: Align
  fill: boolean
  step: number
}) {
  switch (block.type) {
    case 'component': {
      const Component = block.component
      return <Component step={step - blockStep(block)} active={active} />
    }
    case 'kicker':
      return <Kicker block={block} align={align} />
    case 'title':
      return <Title block={block} />
    case 'text':
      return <Text block={block} />
    case 'quote':
      return <Quote block={block} align={align} />
    case 'list':
      return <List block={block} />
    case 'stat':
      return <Stat block={block} />
    case 'timeline':
      return <Timeline block={block} active={active} />
    case 'image':
      return <Image block={block} fill={fill} />
    case 'video':
      return <Video block={block} active={active} fill={fill} />
    case 'audio':
      return <AudioClip block={block} active={active} />
    case 'quiz':
      return <Quiz block={block} active={active} />
    case 'divider':
      return <Divider block={block} align={align} />
  }
}
