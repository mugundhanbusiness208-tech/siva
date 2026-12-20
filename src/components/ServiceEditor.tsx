import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { services } from '../data/content'
import { easeOut } from './ui'

const FILES = ['mobile_apps.dart', 'flutter_ui.dart', 'architecture.dart', 'backend_apis.dart', 'web_launch.dart']
const CLASSES = ['MobileApps', 'FlutterUI', 'Architecture', 'BackendApis', 'WebLaunch']
const pad = (n: number) => String(n).padStart(2, '0')

type Tok = [text: string, cls: string]
const K = 'text-sky' // keyword
const T = 'text-white font-semibold' // type
const S = 'text-[#9ece6a]' // string
const C = 'text-slate-500 italic' // comment
const P = 'text-white/55' // punctuation
const F = 'text-[#7dcfff]' // function / field

function codeFor(i: number): Tok[][] {
  const s = services[i]
  const tags: Tok[] = s.tags.flatMap((t, j) => [[`'${t}'`, S], ...(j < s.tags.length - 1 ? [[', ', P] as Tok] : [])] as Tok[])
  return [
    [[`// ${pad(i + 1)} — ${s.short}`, C]],
    [['class ', K], [CLASSES[i], T], [' extends ', K], ['Service', T], [' {', P]],
    [['  final ', K], ['title', F], [' = ', P], [`'${s.title}'`, S], [';', P]],
    [['  final ', K], ['stack', F], [' = [', P], ...tags, ['];', P]],
    [],
    [['  @override', K]],
    [['  Future', T], ['<', P], ['App', T], ['> ', P], ['deliver', F], ['() ', P], ['async', K], [' {', P]],
    [['    return ', K], ['ship', F], ['(', P], ['toProduction', F], [': ', P], ['true', K], [');', P]],
    [['  }', P]],
    [['}', P]],
  ]
}

const lineLen = (l: Tok[]) => l.reduce((n, [t]) => n + t.length, 0)

export default function ServiceEditor({ active, onChange }: { active: number; onChange: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const [reload, setReload] = useState(0)
  const [hover, setHover] = useState(false)
  const [count, setCount] = useState(0)
  const [ms, setMs] = useState(214)

  const lines = useMemo(() => codeFor(active), [active])
  const total = useMemo(() => lines.reduce((n, l) => n + lineLen(l) + 1, 0), [lines])
  const done = count >= total

  // typewriter
  useEffect(() => {
    if (reduce) return setCount(total)
    if (!inView) return
    setCount(0)
    setMs(120 + Math.round(Math.random() * 180))
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= total) {
          window.clearInterval(id)
          return c
        }
        return c + 3
      })
    }, 14)
    return () => window.clearInterval(id)
  }, [active, reload, inView, total, reduce])

  // render code up to `count` chars; caret sits on the line being typed
  let start = 0
  let caretLine = lines.length - 1
  const rendered = lines.map((line, li) => {
    const len = lineLen(line)
    let left = count - start
    if (caretLine === lines.length - 1 && count <= start + len && li < caretLine) caretLine = li
    const parts: React.ReactNode[] = []
    line.forEach(([text, cls], ti) => {
      if (left <= 0) return
      const shown = text.slice(0, left)
      left -= shown.length
      parts.push(
        <span key={ti} className={cls}>
          {shown}
        </span>,
      )
    })
    start += len + 1
    return parts
  })
  const lineStart = lines.slice(0, caretLine).reduce((n, l) => n + lineLen(l) + 1, 0)
  const caretCol = Math.max(0, Math.min(lineLen(lines[caretLine]), count - lineStart))

  return (
    <div className="editor-glow relative rounded-[1.85rem] p-px shadow-[0_40px_120px_-40px_rgba(2,125,253,0.55)] lg:mt-4">
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative flex flex-col overflow-hidden rounded-[1.8rem] bg-[#070a11] lg:h-[640px]"
    >
      {/* hot-reload flash */}
      <AnimatePresence>
        <motion.div
          key={`flash-${active}-${reload}`}
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-flutter/40 via-flutter/10 to-transparent"
        />
      </AnimatePresence>
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-flutter/15 blur-3xl" />

      {/* title bar */}
      <div className="relative flex items-center gap-4 border-b border-line/70 px-5 py-3.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        </div>
        <p className="hidden flex-1 truncate font-mono text-[11px] text-muted sm:block">
          ~/sivakumar/lib/services/<span className="text-white">{FILES[active]}</span>
        </p>
        <button
          onClick={() => setReload((r) => r + 1)}
          className="ml-auto inline-flex items-center gap-2 rounded-full border border-flutter/50 bg-flutter/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-sky transition-all hover:bg-flutter hover:text-white hover:shadow-[0_0_24px_rgba(2,125,253,0.6)]"
        >
          <span className="text-sm leading-none">⚡</span> Hot reload
        </button>
      </div>

      {/* tabs */}
      <div className="scrollbar-none relative flex overflow-x-auto border-b border-line/70 bg-black/30">
        {FILES.map((f, i) => {
          const on = i === active
          return (
            <button
              key={f}
              onClick={() => onChange(i)}
              className={`relative shrink-0 border-r border-line/60 px-4 py-3 font-mono text-[11px] transition-colors ${
                on ? 'bg-[#070a11] text-white' : 'text-muted hover:bg-white/[0.03] hover:text-white'
              }`}
            >
              <span className={`mr-2 ${on ? 'text-sky' : 'text-flutter/60'}`}>◆</span>
              {f}
              {on && <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-flutter to-sky" />}
              {on && done && (
                <span
                  key={`bar-${active}-${reload}`}
                  onAnimationEnd={() => onChange((active + 1) % FILES.length)}
                  className="absolute inset-x-0 bottom-0 h-px origin-left bg-sky/70"
                  style={{
                    animation: 'tab-progress 7s linear forwards',
                    animationPlayState: hover || !inView ? 'paused' : 'running',
                  }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* code */}
      <div className="relative flex-1 overflow-hidden py-5 pl-2 pr-2 font-mono text-[11.5px] leading-[1.8] sm:pl-4 sm:pr-24 sm:text-[13.5px]">
        {/* minimap */}
        <div className="absolute right-4 top-5 hidden w-14 space-y-[5px] sm:block">
          <span className="absolute -inset-x-1.5 -inset-y-1.5 rounded-md border border-white/5 bg-white/[0.025]" />
          {lines.map((l, li) => (
            <div key={li} className="relative flex h-[3px] gap-[2px]">
              {l.map(([text, cls], ti) => (
                <span
                  key={ti}
                  className={`h-full rounded-full ${cls.includes('sky') ? 'bg-sky/60' : cls.includes('9ece6a') ? 'bg-[#9ece6a]/50' : cls.includes('slate') ? 'bg-slate-600/60' : 'bg-white/25'}`}
                  style={{ width: Math.max(2, Math.min(text.trim().length, 24) * 1.4) }}
                />
              ))}
            </div>
          ))}
        </div>

        {rendered.map((parts, li) => (
          <div
            key={`${active}-${li}`}
            className={`relative flex rounded-md transition-colors duration-200 ${li === caretLine ? 'bg-flutter/[0.09] shadow-[inset_2px_0_0_#38bdf8]' : ''}`}
          >
            <span className={`w-9 shrink-0 select-none pr-4 text-right sm:w-11 ${li === caretLine ? 'text-sky' : 'text-slate-700'}`}>{li + 1}</span>
            <span className="min-w-0 whitespace-pre-wrap break-words">
              {parts}
              {li === caretLine && (
                <span className="ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-sky shadow-[0_0_8px_#38bdf8]" />
              )}
            </span>
          </div>
        ))}
      </div>

      {/* console */}
      <div className="relative min-h-[190px] border-t border-line/70 bg-black/40 px-5 py-4 sm:px-6">
        <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          <span className="text-white">Debug console</span>
          <span className="h-px flex-1 bg-line/70" />
          <span className={done ? 'text-[#28c840]' : 'text-[#febc2e]'}>{done ? '● running' : '● compiling'}</span>
        </div>
        <AnimatePresence mode="wait">
          {done && (
            <motion.div key={`out-${active}-${reload}`} initial="h" animate="s" exit={{ opacity: 0 }} variants={{ s: { transition: { staggerChildren: 0.12 } } }}>
              <motion.p variants={{ h: { opacity: 0, x: -6 }, s: { opacity: 1, x: 0 } }} className="font-mono text-[11.5px] text-muted">
                Performing hot reload...
              </motion.p>
              <motion.p variants={{ h: { opacity: 0, x: -6 }, s: { opacity: 1, x: 0 } }} className="font-mono text-[11.5px] text-muted">
                Reloaded <span className="text-white">1 of 5</span> libraries in <span className="text-sky">{ms}ms</span>.
              </motion.p>
              <motion.p
                variants={{ h: { opacity: 0, y: 6 }, s: { opacity: 1, y: 0 } }}
                className="mt-3 flex gap-3 text-sm leading-relaxed text-white/85 sm:text-[15px]"
              >
                <span className="mt-0.5 font-mono text-[#28c840]">✓</span>
                <span>{services[active].body}</span>
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* status bar */}
      <div className="relative flex items-center gap-4 overflow-hidden bg-gradient-to-r from-flutter to-[#0157c2] px-5 py-1.5 font-mono text-[10px] text-white/90">
        <span>⎇ main</span>
        <span className="hidden sm:inline">{done ? '✓ 0 problems' : '◌ analyzing…'}</span>
        <span className="ml-auto">Ln {caretLine + 1}, Col {caretCol + 1}</span>
        <span className="hidden sm:inline">Dart</span>
        <span className="hidden sm:inline">UTF-8</span>
      </div>
    </div>
    </div>
  )
}
