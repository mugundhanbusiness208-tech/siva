import { bio, education, experience, stackRows, stats } from '../data/content'
import { DisplayHeading, Icon, Label, Reveal } from './ui'

const STACK_GROUPS = [
  { title: 'Flutter Core', note: 'State · architecture' },
  { title: 'Firebase & Data', note: 'Backend · realtime' },
  { title: 'Web & APIs', note: 'Front-end · networking' },
  { title: 'Tools & Delivery', note: 'Ship · maintain' },
]

function StackRow({ items, reverse, duration }: { items: (typeof stackRows)[number]; reverse: boolean; duration: number }) {
  const loop = [...items, ...items, ...items, ...items]
  return (
    <div className="marquee-row marquee-mask overflow-hidden py-2">
      <div
        className={`marquee-track flex w-max gap-3 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        {loop.map((item, i) => (
          <span
            key={i}
            className="group/chip flex shrink-0 items-center gap-3 rounded-2xl border border-line/80 bg-ink/70 py-1.5 pl-1.5 pr-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-flutter/70 hover:bg-flutter/10 hover:shadow-[0_8px_30px_-6px_rgba(2,125,253,0.55)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-flutter/30 bg-gradient-to-br from-flutter/25 to-sky/5 text-sky transition-colors duration-300 group-hover/chip:border-sky group-hover/chip:text-white">
              <Icon name={item.icon} />
            </span>
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-[-0.005em] text-white/80 transition-colors group-hover/chip:text-white sm:text-[15px]">
              {item.label}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

const UNIQUE_COUNT = new Set(stackRows.flat().map((t) => t.label)).size
const statTiles = [...stats, { value: `${UNIQUE_COUNT}+`, label: 'Tools in my stack' }]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-line/60 bg-ink pb-24 pt-12 sm:py-32">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-flutter/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-[45%] h-[380px] w-[380px] rounded-full bg-sky/5 blur-[120px]" />

      {/* intro — full width, no boxes: big INTRO left, bio right, numbers below */}
      <div className="relative px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <Label>About me</Label>
            </Reveal>
            <DisplayHeading lines={['Intro']} className="mt-4 text-[clamp(3.25rem,15vw,5rem)] sm:text-[clamp(5rem,16vw,9rem)] lg:text-[14vw] 2xl:text-[15rem]" />
          </div>
          <Reveal delay={0.1} className="lg:border-l lg:border-line/70 lg:pl-12">
            <p className="font-[Inter] text-[15px] font-normal leading-[1.7] tracking-[-0.005em] text-white/85 sm:font-sans sm:text-xl sm:leading-relaxed sm:tracking-normal sm:text-white/90 xl:text-[1.4rem] xl:leading-[1.6]">
              {bio[0]}
            </p>
            <p className="mt-4 font-[Inter] text-[14px] leading-[1.7] text-muted sm:mt-5 sm:font-sans sm:text-base sm:leading-relaxed xl:text-lg">{bio[1]}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-10 border-t border-line/70 pt-10 sm:mt-16 lg:grid-cols-4">
          {statTiles.map((s, i) => (
            <Reveal key={s.label} delay={0.08 * i} className={`px-1 sm:px-6 ${i % 2 === 1 ? 'border-l border-line/70 pl-6' : ''} ${i > 0 ? 'lg:border-l lg:border-line/70 lg:pl-8' : 'lg:pl-0'}`}>
              <p className="text-ice font-display text-[2.4rem] font-extrabold leading-none sm:text-7xl">{s.value}</p>
              <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted sm:text-xs">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* experience — editorial rows, no boxes */}
        <div className="mt-24 sm:mt-28">
          <div className="flex flex-col gap-6 border-b border-line/70 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Reveal>
                <Label>Journey</Label>
              </Reveal>
              <DisplayHeading lines={['Experience']} className="mt-4 text-[clamp(2.25rem,10vw,6.5rem)] sm:text-[clamp(3rem,7vw,6.5rem)]" />
            </div>
            <Reveal delay={0.1} className="sm:pb-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                <span className="text-white">02</span> roles <span className="mx-2 text-line">/</span>
                <span className="text-white">01</span> degree
              </p>
            </Reveal>
          </div>

          <div>
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={0.06 * i}>
                <article className="group relative grid gap-4 border-b border-line/70 py-8 transition-colors duration-500 hover:bg-gradient-to-r hover:from-flutter/[0.07] hover:to-transparent sm:gap-6 sm:py-12 lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:px-4">
                  <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-flutter via-sky to-transparent transition-transform duration-700 group-hover:scale-x-100" />

                  <div className="flex items-baseline gap-4 lg:flex-col lg:gap-3">
                    <span className="font-display text-3xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_#334155] transition-colors duration-500 group-hover:[-webkit-text-stroke:1px_#38bdf8] sm:text-7xl">
                      0{i + 1}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-flutter">{job.period}</span>
                  </div>

                  <div>
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${
                        i === 0 ? 'border-flutter/50 bg-flutter/10 text-sky' : 'border-line text-muted'
                      }`}
                    >
                      {i === 0 && <span className="h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_8px_#38bdf8]" />}
                      {i === 0 ? 'Latest' : 'Internship'}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-extrabold uppercase leading-[1.15] tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-sky sm:text-4xl">
                      {job.role}
                    </h3>
                    <p className="mt-2 font-[Inter] text-[14px] text-white/80 sm:mt-3 sm:font-sans sm:text-base">
                      {job.company} <span className="text-muted">· {job.place}</span>
                    </p>
                  </div>

                  <ul className="space-y-2.5 font-[Inter] text-[14px] leading-[1.65] text-muted sm:space-y-3 sm:font-sans sm:text-[15px] sm:leading-relaxed lg:pt-1">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-[11px] h-px w-3 shrink-0 bg-flutter sm:w-4 transition-all duration-500 group-hover:w-6" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}

            <Reveal>
              <article className="group relative grid gap-6 border-b border-line/70 py-10 transition-colors duration-500 hover:bg-gradient-to-r hover:from-flutter/[0.07] hover:to-transparent sm:py-12 lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:px-4">
                <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-flutter via-sky to-transparent transition-transform duration-700 group-hover:scale-x-100" />
                <div className="flex items-baseline gap-4 lg:flex-col lg:gap-3">
                  <span className="font-display text-4xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_#334155] transition-colors duration-500 group-hover:[-webkit-text-stroke:1px_#38bdf8] sm:text-7xl">
                    {education.year.slice(2)}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-flutter">Graduated · {education.year}</span>
                </div>
                <div>
                  <span className="inline-flex rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Education</span>
                  <h3 className="mt-4 font-display text-xl font-extrabold uppercase leading-[1.15] tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-sky sm:text-3xl">
                    {education.degree}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-base text-white/80">{education.school}</p>
                  <span className="rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Tamil · English</span>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* THE STACK */}
        <div className="mt-24 sm:mt-28">
          <div className="flex flex-col gap-6 border-b border-line/70 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Reveal>
                <Label>Toolkit</Label>
              </Reveal>
              <DisplayHeading lines={['The Stack']} className="mt-4 text-[clamp(2.25rem,10vw,6.5rem)] sm:text-[clamp(3rem,7vw,6.5rem)]" />
            </div>
            <Reveal delay={0.1} className="flex items-center gap-6 sm:pb-3">
              <div className="sm:text-right">
                <p className="text-ice font-display text-3xl font-extrabold leading-none sm:text-5xl">{UNIQUE_COUNT}+</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Tools I ship with</p>
              </div>
              <span className="hidden h-12 w-px bg-line sm:block" />
              <p className="hidden max-w-[14rem] font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-muted sm:block">
                Hover a row to pause
              </p>
            </Reveal>
          </div>

          <div className="mt-8 space-y-4">
            {stackRows.map((row, i) => (
              <Reveal
                key={i}
                delay={0.06 * i}
                className="group relative grid items-center overflow-hidden rounded-3xl border border-line/70 bg-gradient-to-r from-card via-card/60 to-card/30 transition-colors duration-500 hover:border-flutter/40 lg:grid-cols-[260px_minmax(0,1fr)]"
              >
                <div className="pointer-events-none absolute -left-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-flutter/0 blur-3xl transition-colors duration-500 group-hover:bg-flutter/20" />
                <div className="relative flex flex-col justify-center border-b border-line/60 px-6 py-4 lg:h-full lg:border-b-0 lg:border-r lg:py-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-flutter">
                    0{i + 1} <span className="text-muted">— {row.length} tools</span>
                  </p>
                  <p className="mt-1.5 font-display text-base font-extrabold uppercase sm:text-lg leading-tight tracking-[-0.01em] text-white">{STACK_GROUPS[i]?.title}</p>
                  <p className="mt-1 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{STACK_GROUPS[i]?.note}</p>
                </div>
                <div className="relative py-2">
                  <StackRow items={row} reverse={i % 2 === 1} duration={34 + i * 6} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
