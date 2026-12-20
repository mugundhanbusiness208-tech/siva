import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Label, Reveal } from './ui'

/* 5x5 block-letter glyphs */
const GLYPHS: Record<string, string[]> = {
  A: ['.###.', '#...#', '#####', '#...#', '#...#'],
  P: ['####.', '#...#', '####.', '#....', '#....'],
  S: ['.####', '#....', '.###.', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..'],
  H: ['#...#', '#...#', '#####', '#...#', '#...#'],
  I: ['#####', '..#..', '..#..', '..#..', '#####'],
}
const WORDS = ['APPS', 'THAT', 'SHIP']
const LAYOUTS = [[[0, 1, 2]], [[0, 1], [2]], [[0], [1], [2]]]
const WORD_CELLS = 4 * 6 - 1 // 4 letters, 5 wide + 1 gap
const WORD_GAP = 4

const WHITE = '#FFFFFF'
const BLUE = '#027DFD'
const SKY = '#38BDF8'
const LINE = '#1E293B'
const MUTED = '#A0AEC0'

interface Logical { word: number; letter: number; cx: number; cy: number; color: string }
const LOGICAL: Logical[] = []
WORDS.forEach((w, wi) => {
  w.split('').forEach((ch, li) => {
    GLYPHS[ch].forEach((row, cy) => {
      row.split('').forEach((c, cx) => {
        if (c !== '#') return
        const color = wi === 0 ? WHITE : wi === 1 ? BLUE : li % 2 === 0 ? WHITE : BLUE
        LOGICAL.push({ word: wi, letter: li, cx, cy, color })
      })
    })
  })
})
const POINTS = 10

type Status = 'ready' | 'playing' | 'dropped' | 'lost' | 'won'

interface Brick { x: number; y: number; s: number; color: string }
interface Particle { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number }

export default function BrickGame() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<Status>('ready')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)

  // mutable game state (read inside the rAF loop)
  const g = useRef({
    W: 800,
    H: 500,
    hud: 46,
    bricks: [] as Brick[],
    alive: new Array<boolean>(LOGICAL.length).fill(true),
    paddle: { x: 400, w: 110, h: 10, y: 460, target: 400 },
    ball: { x: 400, y: 440, vx: 0, vy: 0, r: 7, speed: 420 },
    trail: [] as { x: number; y: number }[],
    particles: [] as Particle[],
    status: 'ready' as Status,
    score: 0,
    lives: 3,
    hits: 0,
    keys: { left: false, right: false },
  })

  const setGameStatus = useCallback((s: Status) => {
    g.current.status = s
    setStatus(s)
  }, [])

  /** Compute brick positions for the current canvas size, keeping alive flags. */
  const layout = useCallback(() => {
    const s = g.current
    const pad = s.W < 640 ? 18 : 40
    const top = s.hud + (s.W < 640 ? 26 : 34)
    const availH = s.H * (s.W < 640 ? 0.42 : 0.4)
    let best = { size: 0, li: 0 }
    LAYOUTS.forEach((lines, li) => {
      const cols = Math.max(...lines.map((ws) => ws.length * WORD_CELLS + (ws.length - 1) * WORD_GAP))
      const rows = lines.length * 5 + (lines.length - 1) * 2
      const size = Math.min((s.W - pad * 2) / cols, availH / rows, 22)
      if (size > best.size + 0.5) best = { size, li }
    })
    const size = Math.floor(best.size * 10) / 10
    const lines = LAYOUTS[best.li]
    const origin: Record<number, { x: number; y: number }> = {}
    lines.forEach((ws, lineIdx) => {
      const cols = ws.length * WORD_CELLS + (ws.length - 1) * WORD_GAP
      let x = (s.W - cols * size) / 2
      const y = top + lineIdx * 7 * size
      ws.forEach((wi) => {
        origin[wi] = { x, y }
        x += (WORD_CELLS + WORD_GAP) * size
      })
    })
    s.bricks = LOGICAL.map((b) => ({
      x: origin[b.word].x + (b.letter * 6 + b.cx) * size,
      y: origin[b.word].y + b.cy * size,
      s: size,
      color: b.color,
    }))
    s.paddle.w = Math.max(76, Math.min(140, s.W * 0.14))
    s.paddle.y = s.H - 30
    s.ball.r = s.W < 640 ? 6 : 7
    s.ball.speed = Math.max(330, Math.min(560, s.W * 0.5))
  }, [])

  const placeBallOnPaddle = useCallback(() => {
    const s = g.current
    s.ball.x = s.paddle.x
    s.ball.y = s.paddle.y - s.ball.r - 2
    s.ball.vx = 0
    s.ball.vy = 0
    s.trail = []
  }, [])

  const launch = useCallback(() => {
    const s = g.current
    if (s.status !== 'ready' && s.status !== 'dropped') return
    const angle = (Math.random() * 0.6 - 0.3) // radians from vertical
    const speed = s.ball.speed * (1 + Math.min(0.35, s.hits * 0.004))
    s.ball.vx = Math.sin(angle) * speed
    s.ball.vy = -Math.cos(angle) * speed
    setGameStatus('playing')
  }, [setGameStatus])

  const reset = useCallback(() => {
    const s = g.current
    s.alive.fill(true)
    s.score = 0
    s.lives = 3
    s.hits = 0
    s.particles = []
    setScore(0)
    setLives(3)
    placeBallOnPaddle()
    setGameStatus('ready')
  }, [placeBallOnPaddle, setGameStatus])

  useEffect(() => {
    const canvas = canvasRef.current!
    const wrap = wrapRef.current!
    const ctx = canvas.getContext('2d')!
    const s = g.current
    let raf = 0
    let last = performance.now()
    let visible = false

    const resize = () => {
      const W = wrap.clientWidth
      const H = Math.round(Math.max(440, Math.min(W < 640 ? W * 1.3 : W * 0.58, 680)))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      s.W = W
      s.H = H
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      layout()
      s.paddle.x = Math.min(Math.max(s.paddle.x, s.paddle.w / 2), W - s.paddle.w / 2)
      s.paddle.target = s.paddle.x
      if (s.status !== 'playing') placeBallOnPaddle()
    }

    const burst = (x: number, y: number, color: string, n = 12) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = 60 + Math.random() * 220
        s.particles.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 60,
          life: 0.5 + Math.random() * 0.5,
          color: Math.random() > 0.7 ? SKY : color,
          size: 2 + Math.random() * 3,
        })
      }
    }

    const step = (dt: number) => {
      const p = s.paddle
      if (s.keys.left) p.target -= 720 * dt
      if (s.keys.right) p.target += 720 * dt
      p.target = Math.min(Math.max(p.target, p.w / 2), s.W - p.w / 2)
      p.x += (p.target - p.x) * Math.min(1, dt * 18)

      const b = s.ball
      if (s.status !== 'playing') {
        if (s.status === 'ready' || s.status === 'dropped') {
          b.x = p.x
          b.y = p.y - b.r - 2
        }
      } else {
        const dist = Math.hypot(b.vx, b.vy) * dt
        const n = Math.max(1, Math.ceil(dist / (b.r * 0.7)))
        const sdt = dt / n
        for (let k = 0; k < n; k++) {
          b.x += b.vx * sdt
          b.y += b.vy * sdt

          // walls
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) }
          if (b.x > s.W - b.r) { b.x = s.W - b.r; b.vx = -Math.abs(b.vx) }
          if (b.y < s.hud + b.r) { b.y = s.hud + b.r; b.vy = Math.abs(b.vy) }

          // paddle
          if (b.vy > 0 && b.y + b.r >= p.y && b.y + b.r <= p.y + p.h + 8 && b.x >= p.x - p.w / 2 - b.r && b.x <= p.x + p.w / 2 + b.r) {
            const off = Math.max(-1, Math.min(1, (b.x - p.x) / (p.w / 2)))
            const ang = off * (Math.PI / 3)
            const speed = s.ball.speed * (1 + Math.min(0.35, s.hits * 0.004))
            b.vx = Math.sin(ang) * speed
            b.vy = -Math.cos(ang) * speed
            b.y = p.y - b.r
            burst(b.x, p.y, BLUE, 5)
          }

          // bricks
          for (let i = 0; i < s.bricks.length; i++) {
            if (!s.alive[i]) continue
            const br = s.bricks[i]
            const cx = Math.max(br.x, Math.min(b.x, br.x + br.s))
            const cy = Math.max(br.y, Math.min(b.y, br.y + br.s))
            const dx = b.x - cx, dy = b.y - cy
            if (dx * dx + dy * dy > b.r * b.r) continue
            // reflect on the axis of least penetration
            const ox = b.r + br.s / 2 - Math.abs(b.x - (br.x + br.s / 2))
            const oy = b.r + br.s / 2 - Math.abs(b.y - (br.y + br.s / 2))
            if (ox < oy) {
              b.vx = b.x < br.x + br.s / 2 ? -Math.abs(b.vx) : Math.abs(b.vx)
              b.x += b.vx > 0 ? ox : -ox
            } else {
              b.vy = b.y < br.y + br.s / 2 ? -Math.abs(b.vy) : Math.abs(b.vy)
              b.y += b.vy > 0 ? oy : -oy
            }
            s.alive[i] = false
            s.hits++
            s.score += POINTS
            setScore(s.score)
            burst(br.x + br.s / 2, br.y + br.s / 2, br.color)
            break
          }

          // dropped
          if (b.y - b.r > s.H) {
            s.lives--
            setLives(s.lives)
            burst(b.x, s.H - 6, SKY, 20)
            placeBallOnPaddle()
            setGameStatus(s.lives <= 0 ? 'lost' : 'dropped')
            break
          }
        }
        if (s.status === 'playing' && !s.alive.some(Boolean)) setGameStatus('won')
        s.trail.push({ x: b.x, y: b.y })
        if (s.trail.length > 10) s.trail.shift()
      }

      // particles
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const q = s.particles[i]
        q.life -= dt
        if (q.life <= 0) { s.particles.splice(i, 1); continue }
        q.vy += 520 * dt
        q.vx *= 0.985
        q.x += q.vx * dt
        q.y += q.vy * dt
      }
    }

    const draw = (now: number) => {
      const W = s.W, H = s.H
      ctx.clearRect(0, 0, W, H)

      // subtle dotted floor grid
      ctx.fillStyle = 'rgba(30,41,59,0.55)'
      for (let x = 20; x < W; x += 28) for (let y = s.hud + 20; y < H; y += 28) ctx.fillRect(x, y, 1, 1)

      // HUD
      ctx.fillStyle = 'rgba(5,8,14,0.8)'
      ctx.fillRect(0, 0, W, s.hud)
      ctx.fillStyle = LINE
      ctx.fillRect(0, s.hud, W, 1)
      const small = W < 640
      ctx.font = `500 ${small ? 10 : 11}px "JetBrains Mono", monospace`
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'left'
      ctx.fillStyle = MUTED
      ctx.fillText(small ? '8-BIT ARCHITECTURE' : 'DESTRUCTIBLE 8-BIT ARCHITECTURE', small ? 14 : 20, s.hud / 2)
      ctx.textAlign = 'right'
      ctx.fillStyle = BLUE
      const hearts = Array.from({ length: 3 }, (_, i) => (i < s.lives ? '♥' : '♡')).join(' ')
      ctx.fillText(`SCORE: ${s.score}   LIVES: ${hearts}`, W - (small ? 14 : 20), s.hud / 2)

      // bricks
      for (let i = 0; i < s.bricks.length; i++) {
        if (!s.alive[i]) continue
        const br = s.bricks[i]
        const gap = br.s > 10 ? 1.5 : 1
        ctx.fillStyle = br.color
        ctx.fillRect(br.x + gap / 2, br.y + gap / 2, br.s - gap, br.s - gap)
        ctx.fillStyle = br.color === WHITE ? 'rgba(148,163,184,0.45)' : 'rgba(0,40,110,0.45)'
        ctx.fillRect(br.x + gap / 2, br.y + br.s - gap / 2 - Math.max(1.5, br.s * 0.18), br.s - gap, Math.max(1.5, br.s * 0.18))
      }

      // particles
      for (const q of s.particles) {
        ctx.globalAlpha = Math.min(1, q.life * 1.8)
        ctx.fillStyle = q.color
        ctx.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size)
      }
      ctx.globalAlpha = 1

      // paddle
      const p = s.paddle
      ctx.save()
      ctx.shadowColor = BLUE
      ctx.shadowBlur = 22
      ctx.fillStyle = BLUE
      ctx.beginPath()
      ctx.roundRect(p.x - p.w / 2, p.y, p.w, p.h, 5)
      ctx.fill()
      ctx.restore()
      ctx.fillStyle = 'rgba(255,255,255,0.55)'
      ctx.fillRect(p.x - p.w / 2 + 6, p.y + 2, p.w - 12, 1.5)

      // ball trail + ball
      const b = s.ball
      s.trail.forEach((t, i) => {
        ctx.globalAlpha = (i / s.trail.length) * 0.35
        ctx.fillStyle = SKY
        ctx.beginPath()
        ctx.arc(t.x, t.y, b.r * (0.4 + (i / s.trail.length) * 0.6), 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1
      ctx.save()
      ctx.shadowColor = SKY
      ctx.shadowBlur = 18 + Math.sin(now / 160) * 4
      ctx.fillStyle = WHITE
      ctx.beginPath()
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const loop = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      step(dt)
      draw(now)
      if (visible) raf = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }

    // input
    const toX = (clientX: number) => clientX - canvas.getBoundingClientRect().left
    const onPointerMove = (e: PointerEvent) => { s.paddle.target = toX(e.clientX) }
    const onPointerDown = (e: PointerEvent) => {
      s.paddle.target = toX(e.clientX)
      if (s.status === 'ready' || s.status === 'dropped') launch()
    }
    const onKey = (e: KeyboardEvent, down: boolean) => {
      if (!visible) return
      if (e.key === 'ArrowLeft') { s.keys.left = down; e.preventDefault() }
      if (e.key === 'ArrowRight') { s.keys.right = down; e.preventDefault() }
      if (down && e.key === ' ' && (s.status === 'ready' || s.status === 'dropped')) { launch(); e.preventDefault() }
    }
    const kd = (e: KeyboardEvent) => onKey(e, true)
    const ku = (e: KeyboardEvent) => onKey(e, false)

    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', kd)
    window.addEventListener('keyup', ku)

    const ro = new ResizeObserver(() => { resize(); if (!visible) draw(performance.now()) })
    ro.observe(wrap)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else cancelAnimationFrame(raf)
    })
    io.observe(canvas)
    resize()
    placeBallOnPaddle()
    draw(performance.now())

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', kd)
      window.removeEventListener('keyup', ku)
    }
  }, [launch, layout, placeBallOnPaddle, setGameStatus])

  const overlay =
    status === 'won'
      ? { title: 'You broke it.', sub: `All bricks cleared · Final score ${score}`, cta: 'Reset game' }
      : status === 'lost'
        ? { title: 'Game over', sub: `Final score ${score} · The apps survived this time`, cta: 'Reset game' }
        : status === 'dropped'
          ? { title: 'Ball dropped', sub: `${lives} ${lives === 1 ? 'life' : 'lives'} left · Click or tap to continue`, cta: 'Reset game' }
          : null

  return (
    <section id="play" className="relative overflow-x-clip border-t border-line/60 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-flutter/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Label>Interactive break</Label>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 whitespace-nowrap font-display text-[clamp(1.2rem,6.4vw,2rem)] sm:whitespace-normal sm:text-[clamp(2.8rem,8.5vw,8rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-white [word-spacing:0.18em]">
              Break it if you can
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl text-[15px] text-muted sm:mt-5 sm:text-lg">
              Built with React, TypeScript & HTML5 Canvas. Move your mouse or touch to control the paddle.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 sm:mt-14">
          <div
            ref={wrapRef}
            className="relative overflow-hidden rounded-2xl border border-line bg-deep shadow-[0_40px_120px_-40px_rgba(2,125,253,0.35)]"
          >
            <canvas ref={canvasRef} className="block w-full cursor-none touch-none select-none" aria-label="Brick breaker game spelling APPS THAT SHIP" />

            <AnimatePresence>
              {status === 'ready' && (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-x-0 bottom-16 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
                >
                  <span className="animate-pulse">Click / tap to launch</span>
                  <span className="hidden sm:inline"> · ← → keys also work</span>
                </motion.p>
              )}
              {overlay && (
                <motion.div
                  key={status}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`absolute inset-x-0 bottom-0 top-[46px] flex flex-col items-center justify-center gap-4 px-6 text-center ${
                    status === 'dropped' ? 'pointer-events-none bg-deep/30' : 'bg-deep/75 backdrop-blur-sm'
                  }`}
                >
                  <motion.p
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-ice font-display text-4xl font-extrabold uppercase sm:text-6xl"
                  >
                    {overlay.title}
                  </motion.p>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{overlay.sub}</p>
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={reset}
                    className="pointer-events-auto mt-2 rounded-md bg-flutter px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(2,125,253,0.55)] transition-all hover:-translate-y-0.5 hover:bg-cobalt hover:shadow-[0_0_44px_rgba(56,189,248,0.6)]"
                  >
                    ↻ {overlay.cta}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
