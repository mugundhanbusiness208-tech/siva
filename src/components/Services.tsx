import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services, type IconName } from '../data/content'
import { DisplayHeading, Icon, Label, Reveal, easeOut } from './ui'
import ServiceEditor from './ServiceEditor'

const ICONS: IconName[] = ['phone', 'layers', 'cube', 'firebase', 'globe']
const pad = (n: number) => String(n).padStart(2, '0')

export default function Services() {
  const [active, setActive] = useState(0)
  const current = services[active]

  return (
    <section id="services" className="relative overflow-clip border-t border-line/60 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-flutter/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-sky/5 blur-[140px]" />

      <div className="relative px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* left — sticky showcase that follows the active service */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <Label>02 / Services</Label>
            </Reveal>
            {/* phones: one line · tablet & desktop: two lines */}
            <DisplayHeading lines={['What I can do']} className="mt-5 whitespace-nowrap text-[clamp(1.5rem,8.6vw,2.5rem)] sm:hidden" />
            <DisplayHeading lines={['What I', 'can do']} className="mt-5 hidden text-[clamp(3.2rem,8vw,8.5rem)] sm:block" />

            <Reveal delay={0.15} className="relative mt-12 hidden h-[320px] lg:block">
              {/* orbit rings */}
              <div className="absolute right-0 top-1/2 h-[300px] w-[300px] -translate-y-1/2">
                <div className="absolute inset-0 rounded-full border border-line/80" />
                <div className="absolute inset-0 animate-spin rounded-full" style={{ animationDuration: '18s' }}>
                  <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky shadow-[0_0_16px_#38bdf8]" />
                </div>
                <div className="absolute inset-12 rounded-full border border-dashed border-line" />
                <div className="absolute inset-12 animate-spin rounded-full" style={{ animationDuration: '11s', animationDirection: 'reverse' }}>
                  <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-flutter shadow-[0_0_14px_#027dfd]" />
                </div>
                <div className="absolute inset-[96px] rounded-full bg-flutter/20 blur-2xl" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.6, rotate: 30 }}
                    transition={{ duration: 0.45, ease: easeOut }}
                    className="absolute inset-[100px] flex items-center justify-center rounded-full border border-flutter/60 bg-gradient-to-br from-flutter to-[#01307a] text-white shadow-[0_0_50px_rgba(2,125,253,0.55)]"
                  >
                    <Icon name={ICONS[active]} className="h-9 w-9" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* big counter */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2">
                <div className="flex items-end gap-3 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active}
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '-100%' }}
                      transition={{ duration: 0.45, ease: easeOut }}
                      className="block font-display text-[9rem] font-extrabold leading-[0.85] text-transparent [-webkit-text-stroke:1.5px_#38bdf8]"
                    >
                      {pad(active + 1)}
                    </motion.span>
                  </AnimatePresence>
                  <span className="pb-3 font-mono text-sm text-muted">/ {pad(services.length)}</span>
                </div>
                <div className="mt-6 flex max-w-[240px] flex-wrap gap-2">
                  {current.tags.map((t) => (
                    <motion.span
                      key={active + t}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="rounded-full border border-flutter/40 bg-flutter/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sky"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* right — a live Dart editor: each service is a file that types itself out, then hot-reloads */}
          <Reveal delay={0.1}>
            <ServiceEditor active={active} onChange={setActive} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
