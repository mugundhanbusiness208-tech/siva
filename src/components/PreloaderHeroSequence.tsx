import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import ParticlePortrait, { CHEST, portraitBox } from './ParticlePortrait'
import { profile } from '../data/content'

/**
 * Intro + hero in one component. The intro plays inside the hero itself, so the
 * wordmark never unmounts and nothing jumps when it hands over to the page.
 *
 *  0.0 – 1.4  dot drops to the exact centre (motion trail) → stem shoots up → "!"
 *  1.4 – 3.0  "!" tilts 45° left; S·I·V·A slide in to its left, U·M·A·R tumble in
 *             from the upper right, bounce off the bar and land right of it;
 *             the bar snaps upright and becomes the K (the centre letter) → SIVAKUMAR
 *  3.0 – 4.2  hold
 *  4.2 – 5.5  PORT·KUMAR → PORTFOL·AR → PORTFOLIO + blue light sweep
 *  5.5 – 8.0  word slides down onto the chest, subtitle, particle portrait assembles, navbar
 */

const NAME = 'SIVAKUMAR'
const WORD = 'PORTFOLIO'

const P = { DROP: 0, BAR: 1, TILT: 2, MERGE: 3, NAME: 4, MA: 5, MB: 6, MC: 7, SLIDE: 8, PARTICLES: 9, SUB: 10, NAV: 11 } as const
const TIMELINE: [number, number][] = [
  [P.BAR, 1.05],
  [P.TILT, 1.4],
  [P.MERGE, 2.6],
  [P.NAME, 3.0],
  [P.MA, 4.2],
  [P.MB, 4.6],
  [P.MC, 5.0],
  [P.SLIDE, 5.5],
  [P.PARTICLES, 5.6],
  [P.SUB, 5.95],
  [P.NAV, 7.5],
]

const silk = [0.22, 1, 0.36, 1] as const
/** The "!" becomes the K — the middle letter of SIVAKUMAR, so it forms at the exact centre. */
const BANG = 4
const DISPLAY_FONT = '"Plus Jakarta Sans"'

interface Metrics {
  fs: number
  baseline: number
  capH: number
  capTop: number
  iLeft: number
  stemW: number
  dx: number // shift that puts the K stem (the "!") at the viewport centre
}

/** Distance the word slides down from the viewport centre so it lands on the portrait's chest. */
const slideDistance = () => {
  const H = Math.max(window.innerHeight, 600) // hero is 100svh, min 600px
  const { top, S } = portraitBox(window.innerWidth, H)
  return Math.max(0, top + S * CHEST - H / 2)
}

export default function PreloaderHeroSequence({ onReady }: { onReady: () => void }) {
  const [phase, setPhase] = useState<number>(-1)
  const [skipped, setSkipped] = useState(false)
  const [m, setM] = useState<Metrics | null>(null)
  const [drop, setDrop] = useState(110)
  const sectionRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLHeadingElement>(null)
  const slotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const timers = useRef<number[]>([])
  const readyCalled = useRef(false)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  const vw = typeof window === 'undefined' ? 1440 : window.innerWidth
  const vh = typeof window === 'undefined' ? 900 : window.innerHeight

  // ---------------------------------------------------------------- scroll: title rises + fades, particles disperse
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -(drop + 60)])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const ready = useCallback(() => {
    if (readyCalled.current) return
    readyCalled.current = true
    onReadyRef.current()
  }, [])

  const skip = useCallback(() => {
    if (phase >= P.NAV) return
    timers.current.forEach(clearTimeout)
    setSkipped(true)
    setPhase(P.NAV)
    ready()
  }, [phase, ready])

  useEffect(() => {
    const onResize = () => setDrop(slideDistance())
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Measure the real glyph geometry once the display font is loaded, then run the timeline.
  useEffect(() => {
    let cancelled = false
    const run = async () => {
      try {
        await document.fonts.load(`800 100px ${DISPLAY_FONT}`)
        await document.fonts.ready
      } catch {
        /* fall back to whatever font is available */
      }
      if (cancelled || !wordRef.current || !slotRefs.current[BANG]) return
      const word = wordRef.current
      const fs = parseFloat(getComputedStyle(word).fontSize)
      const ctx = document.createElement('canvas').getContext('2d')!
      ctx.font = `800 ${fs}px ${DISPLAY_FONT}`
      const t = ctx.measureText('K') // left edge + cap height of the K
      const stem = ctx.measureText('I') // an I is exactly one stem wide
      const asc = t.fontBoundingBoxAscent ?? fs * 0.95
      const desc = t.fontBoundingBoxDescent ?? fs * 0.25
      const baseline = (fs - (asc + desc)) / 2 + asc
      const capH = t.actualBoundingBoxAscent
      const iLeft = -t.actualBoundingBoxLeft
      const stemW = stem.actualBoundingBoxRight + stem.actualBoundingBoxLeft
      const wr = word.getBoundingClientRect()
      const sr = slotRefs.current[BANG]!.getBoundingClientRect()
      setM({
        fs,
        baseline,
        capH,
        capTop: baseline - capH,
        iLeft,
        stemW,
        dx: wr.left + wr.width / 2 - (sr.left + iLeft + stemW / 2),
      })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setSkipped(true)
        setPhase(P.NAV)
        ready()
        return
      }
      setPhase(P.DROP)
      timers.current = TIMELINE.map(([p, s]) =>
        window.setTimeout(() => {
          setPhase(p)
          if (p === P.NAV) ready()
        }, s * 1000),
      )
    }
    run()
    return () => {
      cancelled = true
      timers.current.forEach(clearTimeout)
    }
  }, [ready])

  const at = (p: number) => phase >= p
  const intro = phase < P.NAV
  const morphCount = at(P.MC) ? 9 : at(P.MB) ? 7 : at(P.MA) ? 4 : 0
  const instant = { duration: 0 }

  // ---------------------------------------------------------------- letters
  const renderSlot = (i: number) => {
    const ch = i < morphCount ? WORD[i] : NAME[i]
    let initial: Record<string, number> = {}
    let animate: Record<string, number | number[]> = {}
    let transition: Record<string, unknown> = instant

    if (i === BANG) {
      // the real "K" glyph appears only once the bar has become its stem
      initial = { opacity: 0 }
      animate = { opacity: at(P.NAME) ? 1 : 0 }
      transition = skipped ? instant : { duration: 0.25 }
    } else if (i < BANG) {
      // S·I·V·A slide in from the left and line up to the left of the "!"
      initial = { x: -vw * 0.6, opacity: 0 }
      animate = at(P.TILT) ? { x: 0, opacity: 1 } : initial
      transition = skipped || !at(P.TILT) ? instant : { duration: 0.95, ease: silk, delay: 0.05 + (BANG - 1 - i) * 0.07 }
    } else {
      // U·M·A·R tumble in from the upper right, bounce off the tilted bar, snap in
      const k = i - BANG - 1
      const fs = m?.fs ?? 100
      const x0 = vw * 0.3 + k * fs * 0.12
      const y0 = -vh * 0.6
      initial = { x: x0, y: y0, rotate: -22, opacity: 0 }
      animate = at(P.TILT)
        ? {
            x: [x0, x0 * 0.28, x0 * 0.06, 0],
            y: [y0, -fs * 0.75, -fs * 1.05, 0],
            rotate: [-22, 10, -3, 0],
            opacity: [0, 1, 1, 1],
          }
        : initial
      transition =
        skipped || !at(P.TILT)
          ? instant
          : { duration: 0.95, times: [0, 0.42, 0.72, 1], ease: ['easeIn', 'easeOut', 'easeIn'], delay: 0.06 + k * 0.07 }
    }

    return (
      <motion.span
        key={i}
        ref={(el: HTMLSpanElement | null) => {
          slotRefs.current[i] = el
        }}
        layout="position"
        transition={{ layout: { duration: skipped ? 0 : 0.35, ease: silk } }}
        className="relative inline-block"
      >
        <motion.span className="inline-block" initial={initial} animate={animate} transition={transition}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={ch}
              className={`text-metal inline-block ${at(P.MC) && !skipped ? 'shimmer' : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
              initial={{ y: '0.4em', opacity: 0, filter: 'blur(8px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: '-0.4em', opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: skipped ? 0 : 0.34, ease: silk }}
            >
              {ch}
            </motion.span>
          </AnimatePresence>
        </motion.span>
        {i === BANG && renderBang()}
      </motion.span>
    )
  }

  // ---------------------------------------------------------------- the "!" that becomes the K
  const renderBang = () => {
    if (!m) return null
    const d = m.stemW * 0.9 // dot nearly as wide as the I stem
    const gap = d * 0.38
    const barH = m.capH * 1.3 - d - gap // the "!" stands a little taller than the caps
    const slotH = m.fs
    // when merging, the dot slides into the K's junction (stem, mid-height) and is absorbed
    const joinY = -(m.capH * 0.5 - d / 2)
    const joinX = m.stemW * 0.45
    const dropFrom = -vh * 0.62

    let bar: Record<string, number> = { height: 0, y: -(d + gap), rotate: 0, opacity: 0 }
    let barT: Record<string, unknown> = instant
    if (at(P.BAR)) {
      bar = { height: barH, y: -(d + gap), rotate: 0, opacity: 1 }
      barT = { duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }
    }
    if (at(P.TILT)) {
      bar = { ...bar, rotate: -45 }
      barT = { rotate: { type: 'spring', stiffness: 220, damping: 11 } }
    }
    if (at(P.MERGE)) {
      bar = { height: m.capH, y: 0, rotate: 0, opacity: 1 }
      barT = { type: 'spring', stiffness: 320, damping: 22 }
    }
    if (at(P.NAME)) {
      bar = { ...bar, opacity: 0 }
      barT = { duration: 0.25 }
    }

    return (
      <AnimatePresence>
        {!at(P.MA) && !skipped && (
          <motion.span
            key="bang"
            className="pointer-events-none absolute left-0 top-0 h-full w-full"
            exit={{ opacity: 0, scale: 0.6, filter: 'blur(6px)', transition: { duration: 0.3 } }}
          >
            {/* motion trail behind the falling dot */}
            {phase === P.DROP &&
              [1, 2, 3].map((j) => (
                <motion.span
                  key={j}
                  className="absolute rounded-full bg-sky"
                  style={{ left: m.iLeft + m.stemW / 2 - d / 2, top: m.baseline - d, width: d, height: d * 1.4, filter: `blur(${j * 1.6}px)` }}
                  initial={{ y: dropFrom, opacity: 0.38 / j }}
                  animate={{ y: 0, opacity: [0.38 / j, 0.38 / j, 0] }}
                  transition={{ y: { type: 'spring', stiffness: 190, damping: 15, delay: 0.1 + j * 0.035 }, opacity: { duration: 0.85, times: [0, 0.55, 1] } }}
                />
              ))}
            {/* stem */}
            <motion.span
              className="absolute block rounded-[0.025em] bg-white"
              style={{
                left: m.iLeft,
                width: m.stemW,
                bottom: slotH - m.baseline,
                transformOrigin: '50% 100%',
                boxShadow: '0 0 18px rgba(255,255,255,0.4), 0 0 44px rgba(56,189,248,0.4)',
              }}
              initial={{ height: 0, y: -(d + gap), opacity: 0 }}
              animate={bar}
              transition={barT}
            />
            {/* dot: anchored at the bottom, absorbed into the K's junction when it merges */}
            <motion.span
              className="absolute block rounded-full"
              style={{
                left: m.iLeft + m.stemW / 2 - d / 2,
                top: m.baseline - d,
                width: d,
                height: d,
                backgroundColor: at(P.MERGE) ? '#38BDF8' : '#FFFFFF',
                boxShadow: at(P.MERGE)
                  ? '0 0 12px #027DFD, 0 0 30px rgba(2,125,253,0.9)'
                  : '0 0 16px rgba(255,255,255,0.65), 0 0 40px rgba(56,189,248,0.5)',
                transition: 'box-shadow .45s, background-color .45s',
              }}
              initial={{ y: dropFrom, scaleY: 1.6 }}
              animate={phase === P.DROP ? { y: 0, scaleY: [1.6, 1.6, 0.74, 1.1, 1] } : at(P.NAME) ? { x: joinX, y: joinY, scale: 0.2, scaleY: 1, opacity: 0 } : at(P.MERGE) ? { x: joinX, y: joinY, scale: 0.55, scaleY: 1, opacity: 1 } : { x: 0, y: 0, scale: 1, scaleY: 1, opacity: 1 }}
              transition={
                phase === P.DROP
                  ? { y: { type: 'spring', stiffness: 190, damping: 14, delay: 0.1 }, scaleY: { duration: 0.95, times: [0, 0.4, 0.52, 0.7, 1] } }
                  : { type: 'spring', stiffness: 260, damping: 20 }
              }
            />
          </motion.span>
        )}
      </AnimatePresence>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`relative h-[100svh] min-h-[600px] overflow-hidden bg-ink ${intro ? 'cursor-pointer' : ''}`}
      onClick={intro ? skip : undefined}
    >
      {/* centred blue-grey spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(circle at 50% 48%, rgba(56,189,248,0.12) 0%, rgba(5,5,5,1) 55%)' }}
      />

      {/* particle portrait — disperses upward and fades as the page scrolls */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: at(P.PARTICLES) ? 1 : 0 }}
          transition={skipped ? instant : { duration: 1.6 }}
        >
          <motion.div
            className="absolute left-1/2 top-[40%] h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(2,125,253,0.14) 0%, rgba(56,189,248,0.04) 40%, transparent 70%)', opacity: titleOpacity }}
          />
        </motion.div>
        <ParticlePortrait src={profile.portrait} ready={at(P.PARTICLES)} scroll={scrollYProgress} />
        {/* fade the chest into black under the title */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      </div>

      {/* title: resting place is on the portrait's chest */}
      <motion.div
        className="absolute inset-x-0 z-10 flex justify-center px-4"
        style={{ top: `calc(50% + ${drop}px)`, y: titleY, opacity: titleOpacity }}
      >
        <motion.div
          className="relative -translate-y-1/2"
          initial={false}
          animate={{ y: at(P.SLIDE) ? 0 : -drop }}
          transition={at(P.SLIDE) && !skipped ? { duration: 1.25, ease: silk } : instant}
        >
          {/* during formation the "!" (the K slot) sits at the exact centre; the word re-centres as it locks */}
          <motion.div
            initial={false}
            animate={{ x: at(P.MERGE) || !m ? 0 : m.dx }}
            transition={at(P.MERGE) && !skipped ? { duration: 0.55, ease: silk } : instant}
          >
            <h1
              ref={wordRef}
              aria-label="Portfolio — Sivakumar S, Flutter Developer"
              className="relative whitespace-nowrap font-display text-[12vw] md:text-[clamp(2.2rem,min(8.4vw,16vh),9.5rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em]"
              style={{
                visibility: m ? 'visible' : 'hidden',
                filter: at(P.SLIDE) ? 'drop-shadow(0 10px 40px rgba(2,125,253,0.16))' : undefined,
              }}
            >
              {Array.from({ length: 9 }, (_, i) => renderSlot(i))}
            </h1>
          </motion.div>

          {/* subtitle, left-aligned under the "PO" */}
          <motion.p
            className="absolute left-[0.4%] top-full mt-1 whitespace-nowrap font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_0_6px_rgba(0,0,0,0.9)] sm:mt-2"
            initial={{ opacity: 0, y: 12 }}
            animate={at(P.SUB) ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={skipped ? instant : { duration: 0.8, ease: silk }}
          >
            Flutter <span className="text-sky">Developer</span>
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  )
}
