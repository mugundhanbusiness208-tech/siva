import type { CSSProperties, ReactNode } from 'react'
import type { MockupKind } from '../data/content'

/* ------------------------------------------------------------------ */
/* Device frames                                                       */
/* ------------------------------------------------------------------ */

export function Phone({ className = '', style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <div
        className="relative aspect-[9/19.5] w-full rounded-[15%/7%] bg-gradient-to-b from-[#3a4150] via-[#11151d] to-[#262c38] p-[3.4%]"
        style={{
          boxShadow:
            '0 50px 90px -25px rgba(0,0,0,0.95), 0 0 0 1px rgba(148,163,184,0.28), inset 0 0 0 1px rgba(255,255,255,0.09), 0 0 60px -10px rgba(2,125,253,0.35)',
        }}
      >
        {/* side buttons */}
        <span className="absolute -left-[1.6%] top-[18%] h-[6%] w-[1.6%] rounded-l bg-[#2b313d]" />
        <span className="absolute -left-[1.6%] top-[27%] h-[9%] w-[1.6%] rounded-l bg-[#2b313d]" />
        <span className="absolute -right-[1.6%] top-[24%] h-[12%] w-[1.6%] rounded-r bg-[#2b313d]" />
        <div className="@container relative h-full w-full overflow-hidden rounded-[12%/5.6%] bg-[#05080f]">
          <div className="h-full" style={{ fontSize: '3.7cqw' }}>
            {children}
          </div>
          <div className="absolute left-1/2 top-[1.5%] h-[3.3%] w-[31%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/5" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.09] via-transparent to-transparent" />
        </div>
      </div>
    </div>
  )
}

function MacBook({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`absolute ${className}`}>
      <div
        className="relative rounded-[2.4%/3.6%] bg-gradient-to-b from-[#353b47] to-[#14181f] p-[1.5%] pb-[2.2%]"
        style={{ boxShadow: '0 0 0 1px rgba(148,163,184,0.25), inset 0 0 0 1px rgba(255,255,255,0.07), 0 0 80px -20px rgba(2,125,253,0.4)' }}
      >
        <div className="@container relative aspect-[16/10] overflow-hidden rounded-[0.8%] bg-[#04070d]">
          <div className="h-full" style={{ fontSize: '1.15cqw' }}>
            {children}
          </div>
          <div className="absolute left-1/2 top-0 h-[3%] w-[11%] -translate-x-1/2 rounded-b-[30%] bg-black" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
        </div>
      </div>
      {/* base */}
      <div className="relative -ml-[7%] w-[114%]">
        <div
          className="aspect-[100/2.6] w-full rounded-b-[40%/100%] bg-gradient-to-b from-[#59606e] via-[#2a2f39] to-[#0e1117]"
          style={{ boxShadow: '0 40px 70px -18px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.35)' }}
        />
        <div className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-xl bg-[#1b1f27]" />
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-[1.6em] pt-[0.9em] text-[0.82em] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-[0.35em]">
        <span className="flex items-end gap-[0.12em]">
          {[0.35, 0.55, 0.75, 0.95].map((h) => (
            <span key={h} className="w-[0.22em] rounded-sm bg-white" style={{ height: `${h}em` }} />
          ))}
        </span>
        <span className="ml-[0.2em] h-[0.75em] w-[1.5em] rounded-[0.2em] border border-white/70 p-[0.1em]">
          <span className="block h-full w-[75%] rounded-[0.1em] bg-white" />
        </span>
      </span>
    </div>
  )
}

const Dot = ({ c = '#027DFD' }: { c?: string }) => <span className="inline-block h-[0.5em] w-[0.5em] rounded-full" style={{ background: c }} />

/* ------------------------------------------------------------------ */
/* Screens                                                             */
/* ------------------------------------------------------------------ */

function HrmsHome() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#071226] to-[#03060c] font-sans text-white">
      <StatusBar />
      <div className="mt-[1.6em] flex items-center justify-between px-[1.3em]">
        <div className="flex items-center gap-[0.7em]">
          <span className="flex h-[2.6em] w-[2.6em] items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] to-[#027DFD] font-bold">S</span>
          <div className="leading-tight">
            <p className="text-[0.72em] text-[#A0AEC0]">Good morning,</p>
            <p className="font-bold">Siva</p>
          </div>
        </div>
        <span className="relative flex h-[2.3em] w-[2.3em] items-center justify-center rounded-full border border-white/10 bg-white/5">
          <span className="h-[0.9em] w-[0.9em] rounded-t-full border-2 border-b-0 border-white/80" />
          <span className="absolute right-[0.45em] top-[0.45em] h-[0.45em] w-[0.45em] rounded-full bg-[#38BDF8]" />
        </span>
      </div>

      <div className="mx-[1.3em] mt-[1.3em] rounded-[1.2em] bg-gradient-to-br from-[#027DFD] to-[#0a3d8f] p-[1.1em] shadow-[0_1em_2em_-0.8em_#027DFD]">
        <div className="flex items-center justify-between">
          <p className="text-[0.75em] text-white/80">Today's attendance</p>
          <span className="rounded-full bg-white/15 px-[0.6em] py-[0.15em] text-[0.62em]">Present</span>
        </div>
        <p className="mt-[0.4em] text-[2em] font-bold leading-none">09:12 <span className="text-[0.45em] font-medium">AM</span></p>
        <p className="mt-[0.3em] text-[0.7em] text-white/75">Checked in · On time</p>
        <div className="mt-[0.9em] flex gap-[0.5em]">
          <span className="flex-1 rounded-[0.7em] bg-white py-[0.55em] text-center text-[0.75em] font-bold text-[#027DFD]">Check out</span>
          <span className="rounded-[0.7em] bg-white/15 px-[0.9em] py-[0.55em] text-[0.75em]">06h 41m</span>
        </div>
      </div>

      <div className="mt-[1.2em] grid grid-cols-4 gap-[0.6em] px-[1.3em] text-center text-[0.62em] text-[#A0AEC0]">
        {['Leave', 'Permission', 'Payslip', 'Docs'].map((l, i) => (
          <div key={l}>
            <span className="mx-auto flex aspect-square w-[85%] items-center justify-center rounded-[1em] border border-white/10 bg-[#0D1117]">
              <span
                className="h-[1.6em] w-[1.6em] rounded-[0.4em] border-2"
                style={{ borderColor: i % 2 ? '#38BDF8' : '#027DFD', borderRadius: i === 1 ? '50%' : undefined }}
              />
            </span>
            <p className="mt-[0.4em]">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-[1.2em] flex items-center justify-between px-[1.3em]">
        <p className="text-[0.85em] font-bold">Leave requests</p>
        <p className="text-[0.65em] text-[#38BDF8]">See all</p>
      </div>
      <div className="mt-[0.6em] space-y-[0.5em] px-[1.3em]">
        {[
          ['Casual leave', '12 — 13 Dec', 'Approved', true],
          ['Permission · 2h', '18 Dec', 'Pending', false],
          ['Sick leave', '02 Dec', 'Approved', true],
        ].map(([t, d, s, ok]) => (
          <div key={String(t)} className="flex items-center justify-between rounded-[0.8em] border border-white/[0.07] bg-[#0D1117] px-[0.8em] py-[0.6em]">
            <div className="leading-tight">
              <p className="text-[0.75em] font-semibold">{t}</p>
              <p className="text-[0.6em] text-[#A0AEC0]">{d}</p>
            </div>
            <span
              className="rounded-full px-[0.6em] py-[0.15em] text-[0.58em]"
              style={{ background: ok ? 'rgba(56,189,248,0.15)' : 'rgba(160,174,192,0.15)', color: ok ? '#38BDF8' : '#A0AEC0' }}
            >
              {s}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-white/[0.06] bg-[#050912] px-[1em] pb-[1.4em] pt-[0.8em]">
        {[1, 0, 0, 0].map((a, i) => (
          <span key={i} className="flex flex-col items-center gap-[0.25em]">
            <span className="h-[1.1em] w-[1.1em] rounded-[0.3em] border-2" style={{ borderColor: a ? '#027DFD' : '#4b5567' }} />
            {a ? <span className="h-[0.25em] w-[0.25em] rounded-full bg-[#027DFD]" /> : <span className="h-[0.25em]" />}
          </span>
        ))}
      </div>
    </div>
  )
}

function HrmsPayslip() {
  const bars = [0.6, 0.85, 0.7, 0.95, 0.8, 0.9, 0.75]
  return (
    <div className="flex h-full flex-col bg-[#04070e] font-sans text-white">
      <StatusBar />
      <div className="mt-[1.6em] px-[1.3em]">
        <p className="text-[0.65em] uppercase tracking-[0.2em] text-[#A0AEC0]">My workspace</p>
        <p className="text-[1.3em] font-bold">Attendance</p>
      </div>
      <div className="mx-[1.3em] mt-[1em] rounded-[1.1em] border border-white/[0.07] bg-[#0D1117] p-[1em]">
        <div className="flex justify-between text-[0.65em] text-[#A0AEC0]">
          <span>December 2026</span>
          <span className="text-[#38BDF8]">96%</span>
        </div>
        <div className="mt-[0.8em] flex h-[6.5em] items-end gap-[0.45em]">
          {bars.map((b, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-[0.35em]"
              style={{ height: `${b * 100}%`, background: i === 3 ? 'linear-gradient(#38BDF8,#027DFD)' : 'rgba(2,125,253,0.35)' }}
            />
          ))}
        </div>
        <div className="mt-[0.4em] flex justify-between text-[0.55em] text-[#64748b]">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} className="flex-1 text-center">{d}</span>
          ))}
        </div>
      </div>
      <div className="mt-[0.9em] grid grid-cols-3 gap-[0.5em] px-[1.3em]">
        {[
          ['21', 'Present'],
          ['1', 'Leave'],
          ['2', 'Permission'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-[0.9em] border border-white/[0.07] bg-[#0D1117] p-[0.7em]">
            <p className="text-[1.2em] font-bold">{v}</p>
            <p className="text-[0.55em] text-[#A0AEC0]">{l}</p>
          </div>
        ))}
      </div>
      <p className="mt-[1.1em] px-[1.3em] text-[0.85em] font-bold">Payslips & documents</p>
      <div className="mt-[0.5em] space-y-[0.45em] px-[1.3em]">
        {['Payslip · Nov 2026', 'Payslip · Oct 2026', 'Offer letter'].map((d) => (
          <div key={d} className="flex items-center gap-[0.7em] rounded-[0.8em] bg-[#0D1117] px-[0.8em] py-[0.6em]">
            <span className="flex h-[2em] w-[2em] items-center justify-center rounded-[0.5em] bg-[#027DFD]/20 text-[0.6em] font-bold text-[#38BDF8]">PDF</span>
            <span className="flex-1 text-[0.72em]">{d}</span>
            <span className="text-[0.8em] text-[#38BDF8]">↓</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const ROUTE = 'M 40 250 C 120 240 150 190 220 185 S 320 120 380 140 S 500 170 560 150'
const ROUTE2 = 'M 60 40 C 140 70 200 60 260 100 S 360 210 450 200 S 540 120 580 90'

function MapCanvas({ compact = false }: { compact?: boolean }) {
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <pattern id={compact ? 'blk-c' : 'blk'} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#12203a" strokeWidth="1" />
        </pattern>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="600" height="300" fill="#050b16" />
      <rect width="600" height="300" fill={`url(#${compact ? 'blk-c' : 'blk'})`} />
      <path d="M 0 190 Q 200 170 330 210 T 600 200" stroke="#0e2a4f" strokeWidth="14" fill="none" />
      <path d="M 300 0 Q 280 120 330 300" stroke="#101b2e" strokeWidth="9" fill="none" />
      <path d="M 0 90 L 600 120" stroke="#101b2e" strokeWidth="6" fill="none" />
      <path d={ROUTE} stroke="#027DFD" strokeWidth="4" fill="none" filter="url(#glow)" strokeLinecap="round" />
      <path d={ROUTE2} stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeDasharray="6 6" opacity="0.7" />
      <circle r="7" fill="#fff" filter="url(#glow)">
        <animateMotion dur="9s" repeatCount="indefinite" path={ROUTE} />
      </circle>
      <circle r="5" fill="#38BDF8" filter="url(#glow)">
        <animateMotion dur="12s" repeatCount="indefinite" path={ROUTE2} />
      </circle>
      {!compact && (
        <circle r="5" fill="#027DFD" stroke="#fff" strokeWidth="1.5">
          <animateMotion dur="14s" begin="-5s" repeatCount="indefinite" path={ROUTE} />
        </circle>
      )}
      <circle cx="560" cy="150" r="9" fill="none" stroke="#38BDF8" strokeWidth="2">
        <animate attributeName="r" values="6;16;6" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0;1" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="560" cy="150" r="5" fill="#38BDF8" />
      <circle cx="40" cy="250" r="5" fill="#fff" />
    </svg>
  )
}

function WayloDashboard() {
  return (
    <div className="flex h-full bg-[#03060c] font-sans text-white">
      <aside className="flex w-[17%] flex-col border-r border-white/[0.06] bg-[#060a13] px-[1.4em] py-[1.8em]">
        <p className="flex items-center gap-[0.5em] text-[1.5em] font-extrabold tracking-tight">
          <span className="h-[0.8em] w-[0.8em] rotate-45 rounded-[0.15em] bg-[#027DFD]" />
          Waylo
        </p>
        <div className="mt-[2.2em] space-y-[0.4em] text-[0.95em]">
          {['Live map', 'Vehicles', 'Drivers', 'Routes', 'Alerts', 'Reports'].map((m, i) => (
            <p key={m} className={`rounded-[0.6em] px-[0.8em] py-[0.6em] ${i === 0 ? 'bg-[#027DFD]/15 text-[#38BDF8]' : 'text-[#A0AEC0]'}`}>{m}</p>
          ))}
        </div>
        <div className="mt-auto rounded-[0.8em] border border-white/[0.07] p-[0.9em] text-[0.8em] text-[#A0AEC0]">
          <p className="text-white">Admin</p>
          Role-based access
        </div>
      </aside>
      <div className="flex flex-1 flex-col p-[1.8em]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.8em] uppercase tracking-[0.2em] text-[#A0AEC0]">Fleet overview</p>
            <p className="text-[1.9em] font-bold">Live tracking</p>
          </div>
          <span className="flex items-center gap-[0.5em] rounded-full border border-[#38BDF8]/40 px-[1em] py-[0.4em] text-[0.85em] text-[#38BDF8]">
            <Dot c="#38BDF8" /> Realtime · synced
          </span>
        </div>
        <div className="mt-[1.2em] grid grid-cols-4 gap-[1em]">
          {[
            ['Vehicles online', '24'],
            ['On route', '18'],
            ['Avg. ETA', '7 min'],
            ['Alerts', '2'],
          ].map(([l, v], i) => (
            <div key={l} className="rounded-[1em] border border-white/[0.07] bg-[#0A0E17] p-[1em]">
              <p className="text-[0.8em] text-[#A0AEC0]">{l}</p>
              <p className={`mt-[0.2em] text-[1.8em] font-bold ${i === 0 ? 'text-[#38BDF8]' : ''}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-[1.2em] grid flex-1 grid-cols-[1.7fr_1fr] gap-[1em]">
          <div className="relative overflow-hidden rounded-[1em] border border-white/[0.07]">
            <MapCanvas />
            <span className="absolute left-[1em] top-[1em] rounded-[0.5em] bg-black/60 px-[0.8em] py-[0.4em] text-[0.8em] backdrop-blur">Google Maps · Puducherry</span>
          </div>
          <div className="space-y-[0.6em] rounded-[1em] border border-white/[0.07] bg-[#0A0E17] p-[1em]">
            <p className="text-[0.95em] font-semibold">Active vehicles</p>
            {[
              ['PY-01-AB-2041', 'On route', true],
              ['PY-05-CD-1180', 'On route', true],
              ['PY-01-EF-3307', 'Idle', false],
              ['PY-02-GH-0912', 'On route', true],
            ].map(([n, s, on]) => (
              <div key={String(n)} className="flex items-center justify-between rounded-[0.6em] bg-white/[0.03] px-[0.8em] py-[0.55em] text-[0.78em]">
                <span className="flex items-center gap-[0.6em]">
                  <Dot c={on ? '#38BDF8' : '#4b5567'} />
                  {n}
                </span>
                <span className={on ? 'text-[#38BDF8]' : 'text-[#A0AEC0]'}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function WayloPhone() {
  return (
    <div className="relative flex h-full flex-col bg-[#03060c] font-sans text-white">
      <div className="relative flex-1 overflow-hidden">
        <MapCanvas compact />
        <div className="absolute inset-x-0 top-0">
          <StatusBar />
        </div>
        <div className="absolute inset-x-[1em] top-[3.2em] flex items-center gap-[0.6em] rounded-[0.9em] bg-[#0A0E17]/90 px-[0.9em] py-[0.7em] text-[0.75em] backdrop-blur">
          <Dot c="#38BDF8" /> Tracking your vehicle live
        </div>
      </div>
      <div className="rounded-t-[1.4em] border-t border-white/10 bg-[#0A0E17] px-[1.2em] pb-[1.6em] pt-[0.8em]">
        <span className="mx-auto block h-[0.3em] w-[2.6em] rounded-full bg-white/20" />
        <div className="mt-[0.9em] flex items-center justify-between">
          <div>
            <p className="text-[0.62em] uppercase tracking-[0.18em] text-[#A0AEC0]">Arriving in</p>
            <p className="text-[1.7em] font-bold leading-none">6 min</p>
          </div>
          <span className="rounded-full bg-[#027DFD]/15 px-[0.7em] py-[0.25em] text-[0.62em] text-[#38BDF8]">On time</span>
        </div>
        <div className="mt-[0.9em] h-[0.35em] rounded-full bg-white/10">
          <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#027DFD] to-[#38BDF8]" />
        </div>
        <div className="mt-[0.9em] flex items-center gap-[0.7em]">
          <span className="flex h-[2.3em] w-[2.3em] items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] to-[#027DFD] text-[0.8em] font-bold">D</span>
          <div className="flex-1 leading-tight">
            <p className="text-[0.75em] font-semibold">Driver assigned</p>
            <p className="text-[0.6em] text-[#A0AEC0]">PY-01-AB-2041</p>
          </div>
        </div>
        <span className="mt-[1em] block rounded-[0.8em] bg-[#027DFD] py-[0.7em] text-center text-[0.78em] font-bold">Track live</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

export default function Mockup({ kind }: { kind: MockupKind }) {
  if (kind === 'hrms')
    return (
      <>
        <Phone className="left-[17%] top-[3%] w-[34%]" style={{ transform: 'rotate(-4deg)' }}>
          <HrmsHome />
        </Phone>
        <Phone className="left-[52%] top-[11%] z-10 w-[31%]" style={{ transform: 'rotate(5deg)' }}>
          <HrmsPayslip />
        </Phone>
      </>
    )
  if (kind === 'website')
    return (
      <>
        <MacBook className="left-[5%] top-[13%] w-[74%]">
          <img src="/assets/apps/buds-desktop.webp" alt="Buds & Blooms website — desktop" loading="lazy" draggable={false} className="h-full w-full object-cover object-top" />
        </MacBook>
        <Phone className="left-[71%] top-[20%] z-10 w-[22%]" style={{ transform: 'rotate(3deg)' }}>
          <img src="/assets/apps/buds-mobile.webp" alt="Buds & Blooms website — mobile" loading="lazy" draggable={false} className="h-full w-full object-cover object-top" />
        </Phone>
      </>
    )
  return (
    <>
      <MacBook className="left-[5%] top-[14%] w-[74%]">
        <WayloDashboard />
      </MacBook>
      <Phone className="left-[70%] top-[22%] z-10 w-[22%]" style={{ transform: 'rotate(3deg)' }}>
        <WayloPhone />
      </Phone>
    </>
  )
}
