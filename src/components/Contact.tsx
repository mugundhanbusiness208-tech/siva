import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, type IconName } from '../data/content'
import { DisplayHeading, Icon, Label, Reveal } from './ui'

const BLOCKS = [
  { label: 'Mobile app', icon: 'phone', note: 'Flutter · Android & iOS' },
  { label: 'Website', icon: 'globe', note: 'Responsive · HTML / CSS / JS' },
] as const satisfies readonly { label: string; icon: IconName; note: string }[]
const PLATFORMS = ['Android', 'iOS', 'Web']
const WHEN = ['ASAP', 'This month', 'In 2–3 months', 'Just exploring']

function Step({ n, title, hint, children }: { n: string; title: string; hint: string; children: ReactNode }) {
  return (
    <Reveal y={20}>
      <div className="grid gap-3 sm:grid-cols-[48px_1fr]">
        <span className="font-mono text-xs text-flutter">{n}</span>
        <div>
          <p className="font-display text-base font-semibold sm:text-[17px] tracking-[0.005em] text-white/95">
            {title} <span className="ml-2 font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-muted">{hint}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">{children}</div>
        </div>
      </div>
    </Reveal>
  )
}

function Chip({ on, onClick, icon, children }: { on: boolean; onClick: () => void; icon?: IconName; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all duration-300 hover:-translate-y-0.5 ${
        on
          ? 'border-flutter bg-flutter text-white shadow-[0_0_24px_rgba(2,125,253,0.5)]'
          : 'border-line text-white/70 hover:border-flutter/60 hover:text-white'
      }`}
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
      <span className={`text-xs transition-transform duration-300 ${on ? 'rotate-45' : ''}`}>+</span>
    </button>
  )
}

function Slot({ n, label, filled, className = '', children }: { n: string; label: string; filled: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={`relative flex min-h-0 flex-col rounded-2xl border p-2.5 transition-colors duration-500 ${
        filled ? 'border-white/10 bg-white/[0.03]' : 'border-dashed border-line'
      } ${className}`}
    >
      <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
        <span className={filled ? 'text-sky' : 'text-muted'}>
          {n} · {label}
        </span>
        <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] transition-all ${filled ? 'bg-[#28c840] text-black' : 'border border-line text-transparent'}`}>✓</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {!filled && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">waiting for step {n}</span>
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
    </svg>
  )
}

/** Soft aurora backdrop: two slow-drifting blue glows and a faint grid behind the phone. */
function ContactBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[min(1000px,100%)] overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -left-[10%] top-[8%] h-[520px] w-[620px] rounded-full bg-flutter/[0.13] blur-[140px]"
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[2%] top-[20%] h-[480px] w-[480px] rounded-full bg-sky/[0.10] blur-[130px]"
        animate={{ x: [0, -60, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute right-0 top-0 h-full w-1/2 opacity-40 [background-image:linear-gradient(to_right,rgba(30,41,59,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.6)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_55%_55%_at_60%_45%,#000_10%,transparent_70%)]" />
    </div>
  )
}

/** Giant name: dim outline at rest, a light beam sweeps across it; on hover the light follows your cursor and fills the letters. */
function GiantName() {
  const ref = useRef<HTMLDivElement>(null)
  const pausedUntil = useRef(0)

  // Light sweeps on its own (rAF, only while on screen); a mouse or finger takes over for a moment.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const setRadius = () => el.style.setProperty('--r', `${Math.round(Math.min(260, Math.max(70, el.offsetWidth * 0.16)))}px`)
    setRadius()
    window.addEventListener('resize', setRadius)
    if (reduce) {
      el.style.setProperty('--x', '50%')
      return () => window.removeEventListener('resize', setRadius)
    }
    let raf = 0
    let visible = false
    const start = performance.now()
    const tick = (now: number) => {
      if (now > pausedUntil.current) {
        const t = (now - start) / 1000
        const x = 0.5 + 0.46 * Math.sin((t * Math.PI * 2) / 7)
        el.style.setProperty('--x', `${(x * 100).toFixed(2)}%`)
        el.style.setProperty('--y', '55%')
      }
      if (visible) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setRadius)
    }
  }, [])

  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
    pausedUntil.current = performance.now() + (e.pointerType === 'mouse' ? 400 : 1500)
  }
  const text = 'font-display text-[12.5vw] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] whitespace-nowrap text-center'
  return (
    <div ref={ref} onPointerMove={move} onPointerDown={move} className="name-spot relative mt-24 select-none overflow-hidden pb-2">
      {/* base: outline */}
      <p className={`${text} text-transparent [-webkit-text-stroke:1px_#243247]`} aria-label="Sivakumar">
        Sivakumar
      </p>
      {/* lit layer: gradient fill revealed by the moving light */}
      <p aria-hidden="true" className={`name-fill pointer-events-none absolute inset-x-0 top-0 ${text}`}>
        <span className="bg-gradient-to-b from-white via-sky to-flutter bg-clip-text text-transparent">Sivakumar</span>
      </p>
      {/* glow stroke layer for a soft halo around the lit area */}
      <p aria-hidden="true" className={`name-fill pointer-events-none absolute inset-x-0 top-0 ${text} text-transparent opacity-70 blur-[3px] sm:blur-[6px] [-webkit-text-stroke:2px_#38bdf8]`}>
        Sivakumar
      </p>
    </div>
  )
}

function Footer() {
  return (
    <footer className="relative flex items-center justify-between gap-5 border-t border-line/70 py-8 sm:gap-8 sm:py-10">
      <span className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-flutter/60 to-transparent" />

      {/* copyright + R credit */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <p className="font-mono text-xs text-muted">
          <span className="text-white">© 2026 Sivakumar S.</span> All rights reserved.
        </p>
        <span className="hidden h-4 w-px bg-line sm:block" />
        <a
          href="#home"
          title="Designed & built by R"
          aria-label="Designed and built by R"
          className="group inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted"
        >
          crafted by
          <span className="editor-glow relative rounded-full p-px">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-serif text-xl italic leading-none text-white transition-transform duration-500 group-hover:rotate-[360deg]">
              <span className="text-ice-blue -translate-y-px">R</span>
            </span>
          </span>
        </a>
      </div>

      {/* back to top — rotating circular text */}
      <div className="flex shrink-0 justify-end">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="group relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24"
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin text-muted transition-colors group-hover:text-sky" style={{ animationDuration: '14s' }}>
            <defs>
              <path id="footer-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-current font-mono text-[9.5px] uppercase tracking-[0.3em]">
              <textPath href="#footer-circle">Back to top • Back to top • </textPath>
            </text>
          </svg>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:border-flutter group-hover:bg-flutter group-hover:shadow-[0_0_24px_rgba(2,125,253,0.6)]">
            <Icon name="linkUp" className="h-4 w-4" />
          </span>
        </button>
      </div>
    </footer>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = profile.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  const [what, setWhat] = useState<string[]>([])
  const [platforms, setPlatforms] = useState<string[]>([])
  const [when, setWhen] = useState<string | null>(null)
  const [name, setName] = useState('')

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  const filled = [what.length > 0, platforms.length > 0, !!when, name.trim().length > 0]
  const progress = Math.round((filled.filter(Boolean).length / 4) * 100)
  const ready = progress === 100

  const whatsappHref = (() => {
    const text = [
      'Hi Sivakumar! 👋',
      '',
      `*Name:* ${name.trim() || '—'}`,
      `*I'd like to build:* ${what.join(', ') || '—'}`,
      `*Platforms:* ${platforms.join(', ') || '—'}`,
      `*Timeline:* ${when ?? '—'}`,
      '',
      '(sent from your portfolio)',
    ].join('\n')
    return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`
  })()

  const links = [
    { label: 'GitHub', href: profile.github, icon: 'github' as const, external: true },
    { label: 'Call', href: profile.phoneHref, icon: 'phone' as const, external: false },
    { label: 'Resume', href: profile.resume, icon: 'download' as const, external: true },
  ]

  return (
    <section id="contact" className="noise relative overflow-hidden border-t border-line/60 bg-ink pt-20 sm:pt-24 lg:pt-0">
      <ContactBackdrop />
      <div className="relative px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-16 sm:px-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-24 lg:px-10 lg:py-24 xl:gap-32">
          {/* left — brief builder */}
          <div className="flex flex-col gap-10 lg:min-h-[min(600px,76svh)] lg:justify-between">
            <div>
              <Reveal>
                <Label>Available for freelance & full-time roles</Label>
              </Reveal>
              <DisplayHeading lines={["Let's build great apps."]} className="mt-5 text-[clamp(2rem,9vw,2.6rem)] leading-[1.05]! tracking-[0.005em]! sm:text-[3rem] xl:whitespace-nowrap xl:text-[clamp(2.4rem,2.9vw,3.3rem)]" />
              <Reveal delay={0.1}>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-lg">Pick your idea, watch it build, then send it on WhatsApp.</p>
              </Reveal>
            </div>

            <div className="space-y-9">
              <Step n="01" title="What are we building?" hint="one or both">
                {BLOCKS.map((b) => (
                  <Chip key={b.label} on={what.includes(b.label)} onClick={() => toggle(what, setWhat, b.label)} icon={b.icon}>
                    {b.label}
                  </Chip>
                ))}
              </Step>
              <Step n="02" title="Where should it run?" hint="pick any">
                {PLATFORMS.map((p) => (
                  <Chip key={p} on={platforms.includes(p)} onClick={() => toggle(platforms, setPlatforms, p)}>
                    {p}
                  </Chip>
                ))}
              </Step>
              <Step n="03" title="When do you need it?" hint="pick one">
                {WHEN.map((w) => (
                  <Chip key={w} on={when === w} onClick={() => setWhen(when === w ? null : w)}>
                    {w}
                  </Chip>
                ))}
              </Step>
              <Step n="04" title="Who's asking?" hint="your name">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 32))}
                  placeholder="Your name or company"
                  className="w-full max-w-sm border-b border-line bg-transparent pb-2 font-display text-base text-white outline-none sm:text-lg transition-colors placeholder:text-white/25 focus:border-flutter"
                />
              </Step>
            </div>

            <Reveal delay={0.1}>
              <div className="relative flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className={`group inline-flex w-full items-center justify-center gap-3 rounded-full px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-all hover:-translate-y-0.5 sm:w-auto ${
                    ready
                      ? 'bg-[#25d366] text-[#04210f] shadow-[0_0_40px_rgba(37,211,102,0.55)] hover:bg-[#2ee676]'
                      : 'border border-flutter/50 bg-flutter/10 hover:bg-flutter/25'
                  }`}
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  {ready ? 'Send on WhatsApp' : 'Chat on WhatsApp'}
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <button
                  onClick={copy}
                  className="inline-flex h-[48px] min-w-0 flex-1 items-center justify-center gap-2.5 rounded-full border border-line px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-all hover:border-flutter hover:text-white sm:h-[50px] sm:flex-none sm:px-5 sm:tracking-[0.18em]"
                >
                  <Icon name="copy" className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap lg:hidden">Copy email</span>
                  <span className="hidden lg:inline">{profile.email}</span>
                </button>
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    aria-label={l.label}
                    title={l.label}
                    {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full border border-line text-muted sm:h-[50px] sm:w-[50px] transition-all hover:-translate-y-0.5 hover:border-flutter hover:text-white hover:shadow-[0_0_20px_rgba(2,125,253,0.45)]"
                  >
                    <Icon name={l.icon} className="h-[18px] w-[18px]" />
                  </a>
                ))}
                <AnimatePresence>
                  {copied && (
                    <motion.span
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute -top-12 left-0 flex items-center gap-2 rounded-full border border-flutter/60 bg-card px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-sky shadow-[0_0_24px_rgba(2,125,253,0.35)] sm:left-56"
                      role="status"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky" /> Email copied
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>

          {/* right — phone fills slot by slot as the 4 steps are answered */}
          <Reveal delay={0.15} className="flex justify-center">
            <div className="relative">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flutter/25 blur-[100px]" />
              <div className="relative h-[580px] w-[290px] rounded-[3rem] border border-white/15 bg-gradient-to-b from-[#1a2233] to-[#0b0f17] p-3 shadow-[0_50px_120px_-30px_rgba(2,125,253,0.55)] lg:h-[min(600px,76svh)] lg:w-[min(300px,38svh)]">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[2.6rem] bg-[#070a11]">
                  {/* status bar */}
                  <div className="flex items-center justify-between px-7 pt-4 font-mono text-[11px] text-white/80">
                    <span>9:41</span>
                    <span className="h-6 w-24 rounded-full bg-black" />
                    <span className={ready ? 'text-[#28c840]' : ''}>{progress}%</span>
                  </div>

                  {/* 04 — app name */}
                  <div className="px-5 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-sky">{ready ? 'Ready to ship ✓' : 'Building…'}</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={name.trim() ? 'named' : 'empty'}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className={`mt-1 truncate font-display text-[1.4rem] font-extrabold ${name.trim() ? 'text-white' : 'text-white/25'}`}
                      >
                        {name.trim() ? `${name.trim()}'s app` : 'Your app name'}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col gap-2.5 px-4 pb-3 pt-3">
                    {/* 01 — features: tiles stretch to fill the slot whatever the count */}
                    <Slot n="01" label="Features" filled={filled[0]} className="flex-[1.6]">
                      <div
                        className="grid h-full gap-2"
                        style={{
                          gridTemplateColumns: `repeat(${what.length === 1 ? 1 : 2}, minmax(0, 1fr))`,
                          gridTemplateRows: `repeat(${Math.max(1, Math.ceil(what.length / (what.length === 1 ? 1 : 2)))}, minmax(0, 1fr))`,
                        }}
                      >
                        <AnimatePresence>
                          {what.map((w) => {
                            const b = BLOCKS.find((x) => x.label === w)!
                            const big = what.length <= 2
                            return (
                              <motion.div
                                key={w}
                                layout
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.7 }}
                                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                                className={`flex min-h-0 rounded-xl bg-gradient-to-br from-flutter/30 to-white/[0.03] p-2.5 ${
                                  big ? 'flex-col justify-between' : 'items-center gap-2'
                                }`}
                              >
                                <span className={`flex shrink-0 items-center justify-center rounded-lg bg-flutter text-white ${big ? 'h-10 w-10' : 'h-7 w-7'}`}>
                                  <Icon name={b.icon} className={big ? 'h-5 w-5' : 'h-3.5 w-3.5'} />
                                </span>
                                <div className="min-w-0">
                                  <p className={`truncate font-semibold leading-tight text-white ${big ? 'text-sm' : 'text-[11px]'}`}>{b.label}</p>
                                  {big && <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{b.note}</p>}
                                </div>
                              </motion.div>
                            )
                          })}
                        </AnimatePresence>
                      </div>
                    </Slot>

                    {/* 02 — platforms: only the chosen ones, stretched */}
                    <Slot n="02" label="Runs on" filled={filled[1]} className="flex-1">
                      <div className="grid h-full gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(1, platforms.length)}, minmax(0, 1fr))` }}>
                        <AnimatePresence>
                          {PLATFORMS.filter((p) => platforms.includes(p)).map((p) => (
                            <motion.div
                              key={p}
                              layout
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-flutter/60 bg-flutter/20 text-white"
                            >
                              <Icon name={p === 'Web' ? 'globe' : p === 'Android' ? 'android' : 'phone'} className="h-5 w-5" />
                              <span className="font-mono text-[10px] uppercase tracking-[0.15em]">{p}</span>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </Slot>

                    {/* 03 — timeline */}
                    <Slot n="03" label="Timeline" filled={filled[2]} className="flex-1">
                      <AnimatePresence mode="wait">
                        {when && (
                          <motion.div
                            key={when}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex h-full items-center gap-3 rounded-xl bg-gradient-to-r from-sky/20 to-transparent px-3"
                          >
                            <span className="font-display text-2xl font-extrabold text-sky">⏱</span>
                            <div>
                              <p className="font-display text-base font-bold text-white">{when}</p>
                              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">Delivery target</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Slot>
                  </div>

                  {/* build bar */}
                  <div className="border-t border-white/10 px-5 pb-5 pt-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-muted">$ flutter build</span>
                      <span className={ready ? 'text-[#28c840]' : 'text-sky'}>{filled.filter(Boolean).length} / 4 steps</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${ready ? 'from-[#28c840] to-[#25d366]' : 'from-flutter to-sky'}`}
                        animate={{ width: `${Math.max(progress, 4)}%` }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <GiantName />

        <Footer />
      </div>
    </section>
  )
}
