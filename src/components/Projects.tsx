import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { projects, type PlayApp } from '../data/content'
import Mockup, { Phone } from './Mockups'
import { DisplayHeading, Icon, Label, Reveal, easeOut } from './ui'

/** Real app screens that cross-fade on a loop inside a phone frame. */
function ScreenCycle({ shots, delay = 0, alt }: { shots: string[]; delay?: number; alt: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    let id = 0
    const t = window.setTimeout(() => {
      id = window.setInterval(() => setI((n) => (n + 1) % shots.length), 3200)
    }, delay)
    return () => {
      window.clearTimeout(t)
      window.clearInterval(id)
    }
  }, [shots.length, delay])
  return (
    <div className="relative h-full w-full bg-[#05080f]">
      <AnimatePresence initial={false}>
        <motion.img
          key={shots[i]}
          src={shots[i]}
          alt={alt}
          loading="lazy"
          draggable={false}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </AnimatePresence>
    </div>
  )
}

function StaticScreen({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} loading="lazy" draggable={false} className="h-full w-full object-cover object-top" />
}

/** One app → a fan of three phones (centre one cycles). Two apps → one cycling phone each. */
function AppShowcase({ apps }: { apps: PlayApp[] }) {
  if (apps.length === 1) {
    const a = apps[0]
    return (
      <a href={a.href} target="_blank" rel="noreferrer" aria-label={`Open ${a.name} on Google Play`} className="cursor-pointer">
        <Phone className="left-[13%] top-[13%] w-[25%] opacity-80" style={{ transform: 'rotate(-9deg)' }}>
          <StaticScreen src={a.shots[a.shots.length - 1]} alt={`${a.name} screen`} />
        </Phone>
        <Phone className="left-[62%] top-[13%] w-[25%] opacity-80" style={{ transform: 'rotate(9deg)' }}>
          <StaticScreen src={a.shots[2] ?? a.shots[0]} alt={`${a.name} screen`} />
        </Phone>
        <Phone className="left-[34.5%] top-[4%] z-10 w-[31%]">
          <ScreenCycle shots={a.shots} alt={`${a.name} app screen`} />
        </Phone>
      </a>
    )
  }
  return (
    <>
      {apps.slice(0, 2).map((a, k) => (
        <a key={a.name} href={a.href} target="_blank" rel="noreferrer" aria-label={`Open ${a.name} on Google Play`} className="cursor-pointer">
        <Phone
          className={k === 0 ? 'left-[16%] top-[4%] z-10 w-[31%]' : 'left-[53%] top-[10%] w-[31%]'}
          style={{ transform: `rotate(${k === 0 ? -4 : 5}deg)` }}
        >
          <ScreenCycle shots={a.shots} delay={k * 1600} alt={`${a.name} app screen`} />
        </Phone>
        </a>
      ))}
    </>
  )
}

function PlayIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M4.6 2.3a1.4 1.4 0 0 0-.6 1.2v17a1.4 1.4 0 0 0 .6 1.2l9.6-9.7-9.6-9.7Zm10.7 8.6 2.6-2.6L6.6 1.9l8.7 9Zm0 2.2-8.7 9 11.3-6.4-2.6-2.6Zm5.9-3.4-2.4-1.4-2.9 2.8 2.9 2.8 2.4-1.4a1.6 1.6 0 0 0 0-2.8Z" />
    </svg>
  )
}

function Stage({ project, flip }: { project: (typeof projects)[number]; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 })
  const lightX = useTransform(mx, [-0.5, 0.5], ['30%', '70%'])

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current!.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line bg-[radial-gradient(ellipse_at_50%_0%,#0f1a2e_0%,#070a11_55%,#050505_100%)] [perspective:1400px]"
      initial={{ opacity: 0, x: flip ? 60 : -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1.1, ease: easeOut }}
    >
      {/* dark-room spotlight + floor */}
      <motion.div
        className="pointer-events-none absolute -top-1/4 h-[90%] w-[70%] -translate-x-1/2 rounded-full bg-flutter/20 blur-[80px]"
        style={{ left: lightX }}
      />
      <div className="pointer-events-none absolute inset-x-[10%] bottom-[6%] h-[14%] rounded-[100%] bg-black/80 blur-2xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,#000_70%)]" />

      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: rx, rotateY: ry }}>
        {project.apps ? (
          <AppShowcase apps={project.apps} />
        ) : (
          <a href={project.links[0]?.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="cursor-pointer">
            <Mockup kind={project.mockup} />
          </a>
        )}
      </motion.div>

      {project.apps ? (
        <span className="absolute bottom-4 left-5 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-sky/80 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840] shadow-[0_0_8px_#28c840]" /> Real screens · live on Google Play
        </span>
      ) : project.mockup === 'website' ? (
        <span className="absolute bottom-4 left-5 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-sky/80 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840] shadow-[0_0_8px_#28c840]" /> Real screens · desktop & mobile
        </span>
      ) : (
        <span className="absolute bottom-4 left-5 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-muted/70 sm:block">Interface concept</span>
      )}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-x-clip border-t border-line/60 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <Label>03 / Selected work</Label>
        </Reveal>
        <DisplayHeading lines={['Featured', 'apps']} className="mt-5 text-[clamp(2.5rem,11vw,3.5rem)] sm:text-[clamp(3rem,10.5vw,10.5rem)]" />

        <div className="mt-20 space-y-28 sm:mt-28 sm:space-y-36">
          {projects.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <article key={p.title} className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                <div className={flip ? 'lg:order-2' : ''}>
                  <Stage project={p} flip={flip} />
                </div>
                <div className={flip ? 'lg:order-1' : ''}>
                  <Reveal>
                    <div className="flex items-center gap-4">
                      <span className="text-ice font-display text-[2.75rem] font-extrabold leading-none sm:text-7xl">{p.index}</span>
                      <span className="rounded-full border border-flutter/50 bg-flutter/10 px-3 py-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-flutter sm:text-[11px] sm:tracking-[0.18em]">
                        <span className="hidden sm:inline">{p.index} // </span>{p.category}
                      </span>
                    </div>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <h3 className="mt-5 font-display text-[1.75rem] font-extrabold uppercase leading-[1.05] tracking-tight text-white [word-spacing:0.12em] sm:mt-6 sm:text-6xl">{p.title}</h3>
                    <p className="mt-2.5 font-[Inter] text-[13px] font-medium leading-snug text-sky sm:mt-3 sm:font-mono sm:text-sm sm:uppercase sm:tracking-[0.18em]">{p.subtitle}</p>
                  </Reveal>
                  <Reveal delay={0.14}>
                    <p className="mt-4 font-[Inter] text-[14px] leading-[1.7] text-white/70 sm:mt-6 sm:font-sans sm:text-lg sm:leading-relaxed sm:text-muted">{p.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-3 font-[Inter] text-[14px] leading-[1.65] text-white/85 sm:font-sans sm:text-base sm:leading-relaxed">
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-flutter sm:mt-2" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded border border-line bg-panel px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted sm:px-2.5 sm:text-[11px]">
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.apps ? (
                      <div className="mt-8 flex flex-wrap gap-3">
                        {p.apps.map((app) => (
                          <a
                            key={app.href}
                            href={app.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center gap-3 rounded-2xl border border-line bg-card/70 py-2.5 pl-2.5 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-flutter/60 hover:bg-flutter/10 hover:shadow-[0_10px_40px_-10px_rgba(2,125,253,0.55)]"
                          >
                            <img src={app.icon} alt="" className="h-12 w-12 rounded-xl" />
                            <span className="min-w-0">
                              <span className="block font-display text-[15px] font-bold leading-tight text-white">{app.name}</span>
                              <span className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:tracking-[0.15em]">
                                <PlayIcon className="h-3 w-3 text-sky" /> Google Play · {app.downloads} downloads
                              </span>
                            </span>
                            <Icon name="arrow" className="ml-2 h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group mt-8 inline-flex items-center gap-3 border-b border-line pb-2 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-flutter hover:text-flutter"
                        >
                          {l.label}
                          <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ))
                    )}
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
