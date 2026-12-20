import { useEffect, useRef } from 'react'
import type { MotionValue } from 'framer-motion'

/**
 * Turns a photo into thousands of particles on a black canvas.
 * - A transparent PNG's alpha channel is used as the exact cut-out; for photos
 *   without transparency the light background is removed with a border flood-fill.
 * - High-contrast black & white halftone: brightness and dot size follow the photo's
 *   luminance (bright face, dim hair texture), with a faint sky-blue rim light.
 * - Particles assemble when `ready` turns true, scatter from the pointer, then reform.
 */

const RIM = '56,189,248'
const Q = 24 // colour quantisation step per channel (keeps the number of fillStyle changes small)

interface Field {
  count: number
  hx: Float32Array
  hy: Float32Array
  x: Float32Array
  y: Float32Array
  vx: Float32Array
  vy: Float32Array
  size: Float32Array
  delay: Float32Array
  jx: Float32Array // random scatter direction used for scroll dispersion
  jy: Float32Array
  bucketStart: number[] // start index of each colour bucket (+1 trailing entry)
  bucketColor: string[] // 'r,g,b' of each bucket
  bucketAlpha: number[]
}

/**
 * Where the portrait sits in the hero: the whole photo is always inside the viewport.
 * Desktop: under the navbar, bottom edge on the bottom of the hero.
 * Mobile: full width, centred vertically with room for the title.
 * Shared with the hero so the PORTFOLIO title can sit on the chest.
 */
export function portraitBox(W: number, H: number) {
  const mobile = W < 768
  if (mobile) {
    // slightly larger and sitting lower, so less empty space is left under the portrait
    const S = Math.min(H * 0.66, W * 1.25)
    return { mobile, S, top: Math.max(64, (H - S) * 0.72), left: (W - S) / 2 }
  }
  const S = Math.min(H - 70, W * 0.6)
  return { mobile, S, top: Math.max(64, H - S), left: (W - S) / 2 }
}

/** Vertical position (0–1 of the portrait) where the title overlaps the chest. */
export const CHEST = 0.74

function buildField(img: HTMLImageElement, W: number, H: number): Field {
  // Portrait box: centred horizontally, sitting under the nav and running to the bottom.
  const { mobile, S, top, left } = portraitBox(W, H)
  const gap = mobile ? 3.4 : S > 760 ? 3.9 : 3.6
  const N = Math.round(S / gap)

  const off = document.createElement('canvas')
  off.width = N
  off.height = N
  const octx = off.getContext('2d', { willReadFrequently: true })!
  octx.drawImage(img, 0, 0, N, N)
  const data = octx.getImageData(0, 0, N, N).data

  // Background mask: the PNG's own transparency if it has any, else flood-fill the light backdrop.
  const bg = new Uint8Array(N * N)
  let hasAlpha = false
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 250) {
      hasAlpha = true
      break
    }
  }
  if (hasAlpha) {
    for (let i = 0; i < N * N; i++) bg[i] = data[i * 4 + 3] < 110 ? 1 : 0
  } else {
    const lum = new Float32Array(N * N)
    const sat = new Float32Array(N * N)
    for (let i = 0; i < N * N; i++) {
      const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2]
      lum[i] = 0.299 * r + 0.587 * g + 0.114 * b
      sat[i] = Math.max(r, g, b) - Math.min(r, g, b)
    }
    const stack: number[] = []
    for (let x = 0; x < N; x++) stack.push(x)
    for (let y = 0; y < Math.floor(N * 0.75); y++) stack.push(y * N, y * N + N - 1)
    while (stack.length) {
      const i = stack.pop()!
      if (bg[i] || lum[i] <= 222 || sat[i] >= 22) continue
      bg[i] = 1
      const x = i % N, y = (i / N) | 0
      if (x > 0) stack.push(i - 1)
      if (x < N - 1) stack.push(i + 1)
      if (y > 0) stack.push(i - N)
      if (y < N - 1) stack.push(i + N)
    }
  }

  // Group particles by (quantised colour, alpha) so each frame needs few fillStyle changes.
  const bucketIds = new Map<string, number>()
  const bucketColor: string[] = []
  const bucketAlpha: number[] = []
  const bucketOf = (rgb: string, alpha: number) => {
    const a = Math.round(alpha * 16) / 16
    const key = rgb + '|' + a
    let id = bucketIds.get(key)
    if (id === undefined) {
      id = bucketColor.length
      bucketIds.set(key, id)
      bucketColor.push(rgb)
      bucketAlpha.push(a)
    }
    return id
  }
  const qz = (c: number) => Math.min(255, Math.round(c / Q) * Q)

  type Raw = { hx: number; hy: number; size: number; bucket: number }
  const raw: Raw[] = []
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x
      if (bg[i]) continue
      const v = y / N
      // darken the chest/shirt so the white title stays readable, and melt the bottom edge
      const fy = v > 0.56 ? Math.max(0, 1 - (v - 0.56) / 0.44) ** 1.2 : 1
      // soften the photo's straight left/right crop where the shoulders touch the frame
      const ex = Math.min(x, N - 1 - x) / N
      const fx = ex < 0.16 ? ex / 0.16 : 1
      const fade = fy * fx
      if (fade < 0.04) continue

      let rim = false
      if (v > 0.8) rim = false
      else if (x > 0 && bg[i - 1]) rim = true
      else if (x < N - 1 && bg[i + 1]) rim = true
      else if (y > 0 && bg[i - N]) rim = true
      else if (y < N - 1 && bg[i + N]) rim = true

      let rgb: string, alpha: number, size: number
      if (rim) {
        rgb = RIM
        alpha = 0.55
        size = gap * 0.6
      } else {
        // halftone: luminance → grey level and dot size (contrast-boosted)
        const L = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255
        const t = Math.min(1, Math.max(0, (L - 0.06) / 0.8)) ** 1.15
        const g = qz(40 + 215 * t)
        rgb = `${g},${g},${g}`
        alpha = 0.35 + 0.65 * t
        size = gap * (0.42 + 0.5 * t)
      }
      raw.push({
        hx: left + x * gap + (Math.random() - 0.5) * gap * 0.2,
        hy: top + y * gap + (Math.random() - 0.5) * gap * 0.2,
        size,
        bucket: bucketOf(rgb, alpha * fade),
      })
    }
  }
  raw.sort((a, b) => a.bucket - b.bucket)

  const n = raw.length
  const f: Field = {
    count: n,
    hx: new Float32Array(n),
    hy: new Float32Array(n),
    x: new Float32Array(n),
    y: new Float32Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    size: new Float32Array(n),
    delay: new Float32Array(n),
    jx: new Float32Array(n),
    jy: new Float32Array(n),
    bucketStart: [],
    bucketColor,
    bucketAlpha,
  }
  const buckets = bucketColor.length
  let b = 0
  for (let i = 0; i < n; i++) {
    const p = raw[i]
    while (b <= p.bucket) f.bucketStart[b++] = i
    f.hx[i] = p.hx
    f.hy[i] = p.hy
    f.size[i] = p.size
    f.delay[i] = Math.random() * 0.5
    const ja = Math.random() * Math.PI * 2
    const jr = 0.4 + Math.random()
    f.jx[i] = Math.cos(ja) * jr
    f.jy[i] = Math.sin(ja) * jr
  }
  while (b <= buckets) f.bucketStart[b++] = n
  return f
}

export default function ParticlePortrait({
  src,
  ready,
  scroll,
}: {
  src: string
  ready: boolean
  /** 0 → 1 scroll progress through the hero; particles disperse outward as it grows */
  scroll?: MotionValue<number>
}) {
  const scrollRef = useRef(scroll)
  scrollRef.current = scroll
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const readyRef = useRef(ready)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    readyRef.current = ready
    if (ready && startRef.current === null) startRef.current = performance.now()
  }, [ready])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = 1
    let field: Field | null = null
    let raf = 0
    let visible = true
    let img: HTMLImageElement | null = null
    const mouse = { x: -9999, y: -9999, active: false }

    // Ambient dust
    const dust = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.3,
      s: Math.random() * 0.00025 + 0.00008, blue: Math.random() > 0.5, ph: Math.random() * Math.PI * 2,
    }))

    // Eruption: every particle bursts out of the portrait's core into a dust cloud
    // over the upper canvas, then swirls back into the face.
    const scatter = (f: Field) => {
      const cx = W / 2, cy = H * 0.42
      const reach = Math.max(W, H)
      for (let i = 0; i < f.count; i++) {
        const a = Math.random() * Math.PI * 2
        const r0 = Math.random() * 40
        const v = (0.012 + Math.random() * 0.05) * reach
        f.x[i] = cx + Math.cos(a) * r0
        f.y[i] = cy + Math.sin(a) * r0 * 0.7
        f.vx[i] = Math.cos(a) * v
        f.vy[i] = Math.sin(a) * v * 0.62
      }
    }

    const rebuild = () => {
      const rect = canvas.getBoundingClientRect()
      W = rect.width
      H = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!img || W === 0) return
      field = buildField(img, W, H)
      // Erupt + assemble only once. A later rebuild (resize, scrollbar returning after the
      // intro, mobile URL bar) must not replay the assembly — particles go straight home.
      if (startRef.current !== null) {
        field.x.set(field.hx)
        field.y.set(field.hy)
      } else {
        scatter(field)
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      ctx.clearRect(0, 0, W, H)

      // dust
      for (const d of dust) {
        d.y -= d.s * 16
        if (d.y < -0.02) { d.y = 1.02; d.x = Math.random() }
        const a = 0.25 + 0.25 * Math.sin(now * 0.001 + d.ph)
        ctx.fillStyle = d.blue ? `rgba(56,189,248,${a})` : `rgba(255,255,255,${a * 0.7})`
        ctx.fillRect(d.x * W, d.y * H, d.r, d.r)
      }

      const f = field
      if (!f || !readyRef.current || startRef.current === null) return
      const t = (now - startRef.current) / 1000
      const R = W < 768 ? 70 : 110
      const R2 = R * R
      const mx = mouse.x, my = mouse.y, mActive = mouse.active

      const ERUPT = 0.6 // seconds of free-flying dust before the pull starts
      const swirl = reduced ? 0 : Math.max(0, 1 - t / 1.9)
      const scx = W / 2, scy = H * 0.42
      const sp = Math.min(1, Math.max(0, scrollRef.current?.get() ?? 0))
      // scroll dispersion: breaks apart from the first pixel of scroll, drifting up and out like stardust
      const disp = sp * (0.9 + sp * 1.1)
      const spread = Math.max(W, H) * 0.26
      const lift = H * 0.3
      for (let i = 0; i < f.count; i++) {
        const tx = disp > 0.0005 ? f.hx[i] + (f.hx[i] - scx) * disp * 0.7 + f.jx[i] * spread * disp : f.hx[i]
        const ty = disp > 0.0005 ? f.hy[i] + (f.hy[i] - scy) * disp * 0.7 + f.jy[i] * spread * disp - (0.5 + Math.abs(f.jx[i])) * lift * disp : f.hy[i]
        const local = reduced ? 10 : t - ERUPT - f.delay[i]
        let vx = f.vx[i], vy = f.vy[i]
        let damp = 0.84
        if (local < 0) {
          // dust cloud: drift and start swirling
          damp = 0.93
        } else {
          // magnetic pull ramps up for a smooth coalescing
          const k = local < 1.0 ? 0.004 + 0.042 * local : 0.046
          vx += (tx - f.x[i]) * k
          vy += (ty - f.y[i]) * k
        }
        if (swirl > 0) {
          const dx = f.x[i] - scx, dy = f.y[i] - scy
          vx += -dy * 0.0011 * swirl
          vy += dx * 0.0011 * swirl
        }
        if (mActive) {
          const dx = f.x[i] - mx, dy = f.y[i] - my
          const d2 = dx * dx + dy * dy
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const force = (1 - d / R) * 3.2
            vx += (dx / d) * force
            vy += (dy / d) * force
          }
        }
        vx *= damp
        vy *= damp
        f.vx[i] = vx
        f.vy[i] = vy
        f.x[i] += vx
        f.y[i] += vy
      }

      // Draw by colour bucket for speed
      const intro = Math.min(1, t / 0.5) * Math.max(0, 1 - sp * 1.25)
      for (let b = 0; b < f.bucketColor.length; b++) {
        const s = f.bucketStart[b], e = f.bucketStart[b + 1]
        if (s === e) continue
        ctx.fillStyle = `rgba(${f.bucketColor[b]},${(f.bucketAlpha[b] * intro).toFixed(3)})`
        for (let i = s; i < e; i++) {
          const sz = f.size[i]
          ctx.fillRect(f.x[i] - sz / 2, f.y[i] - sz / 2, sz, sz)
        }
      }

    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = mouse.y >= 0 && mouse.y <= rect.height
    }
    const onLeave = () => { mouse.active = false }
    const onUp = (e: PointerEvent) => { if (e.pointerType !== 'mouse') mouse.active = false }

    const image = new Image()
    image.decoding = 'async'
    image.onload = () => { img = image; rebuild() }
    image.src = src

    let resizeTimer = 0
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(rebuild, 120)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [src])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
}
