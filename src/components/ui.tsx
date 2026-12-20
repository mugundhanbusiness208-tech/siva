import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { IconName } from '../data/content'

export const easeOut = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Massive display heading whose lines slide up from a mask. */
export function DisplayHeading({
  lines,
  className = '',
  align = 'left',
  textClass = 'text-ice',
}: {
  lines: string[]
  className?: string
  align?: 'left' | 'right' | 'center'
  textClass?: string
}) {
  const alignCls = align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'
  return (
    <motion.h2
      className={`font-display font-extrabold uppercase leading-[0.88] tracking-[-0.02em] [word-spacing:0.16em] ${alignCls} ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-60px' }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`${textClass} block`}
            variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
            transition={{ duration: 1, ease: easeOut, delay: i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-flutter sm:text-xs ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-flutter shadow-[0_0_10px_#027DFD]" />
      {children}
    </p>
  )
}

export function Icon({ name, className = 'h-4 w-4' }: { name: IconName | 'arrow' | 'mail' | 'copy' | 'download' | 'linkUp'; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (name) {
    case 'flutter':
      return (
        <svg {...common} stroke="none" fill="currentColor">
          <path d="M14.3 2 4 12.3l3.2 3.2L20.7 2h-6.4Z" />
          <path d="M14.3 11.1 8.8 16.6l3.2 3.2L20.7 11.1h-6.4Z" opacity=".75" />
          <path d="m12 19.8 2.3 2.2h6.4l-5.5-5.5-3.2 3.3Z" opacity=".55" />
        </svg>
      )
    case 'dart':
      return (
        <svg {...common}>
          <path d="M5 8.5 8.5 5h8L20 8.5v8L16.5 20h-8L5 16.5Z" />
          <path d="M5 8.5 16.5 20M8.5 5 20 16.5" opacity=".6" />
        </svg>
      )
    case 'firebase':
      return (
        <svg {...common}>
          <path d="M5 18 7.5 3.5l3.4 6.3L13 6l6 12-7 3.8Z" />
        </svg>
      )
    case 'database':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
          <path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...common}>
          <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
          <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
        </svg>
      )
    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15Z" />
          <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
        </svg>
      )
    case 'map':
      return (
        <svg {...common}>
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
      )
    case 'api':
      return (
        <svg {...common}>
          <path d="M4 8h12M12 4l4 4-4 4M20 16H8M12 12l-4 4 4 4" />
        </svg>
      )
    case 'code':
      return (
        <svg {...common}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
        </svg>
      )
    case 'git':
      return (
        <svg {...common}>
          <circle cx="6" cy="5.5" r="2" />
          <circle cx="6" cy="18.5" r="2" />
          <circle cx="18" cy="8.5" r="2" />
          <path d="M6 7.5v9M18 10.5c0 4-6 3.5-11 6.5" />
        </svg>
      )
    case 'github':
      return (
        <svg {...common} stroke="none" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...common}>
          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
      )
    case 'globe':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />
        </svg>
      )
    case 'rocket':
      return (
        <svg {...common}>
          <path d="M14 4.5c3-1.5 5.5-1.5 5.5-1.5s0 2.5-1.5 5.5L12 14.5 9.5 12Z" />
          <path d="M9.5 12 6 11.5 8 8.5h4M12 14.5l.5 3.5 3-2v-4M7 17c-1.5.5-2.5 2-2.5 3.5C6 20.5 7.5 19.5 8 18" />
        </svg>
      )
    case 'bolt':
      return (
        <svg {...common}>
          <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6Z" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    case 'bug':
      return (
        <svg {...common}>
          <rect x="7.5" y="7" width="9" height="13" rx="4.5" />
          <path d="M9 7.5a3 3 0 0 1 6 0M4 12h3.5M16.5 12H20M5 6.5l3 2M19 6.5l-3 2M5 18.5l3-2M19 18.5l-3-2M12 11v9" />
        </svg>
      )
    case 'cube':
      return (
        <svg {...common}>
          <path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4Z" />
          <path d="m4 7.4 8 4.6 8-4.6M12 12v9.2" />
        </svg>
      )
    case 'android':
      return (
        <svg {...common}>
          <path d="M5 16V11a7 7 0 0 1 14 0v5Z" />
          <path d="m7 5.5 1.5 2.3M17 5.5l-1.5 2.3" />
          <circle cx="9.3" cy="12" r=".6" fill="currentColor" />
          <circle cx="14.7" cy="12" r=".6" fill="currentColor" />
        </svg>
      )
    case 'tool':
      return (
        <svg {...common}>
          <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="8" cy="17" r="2" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M7 17 17 7M8.5 7H17v8.5" />
        </svg>
      )
    case 'linkUp':
      return (
        <svg {...common}>
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 6 8.5 7 8.5-7" />
        </svg>
      )
    case 'copy':
      return (
        <svg {...common}>
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </svg>
      )
    case 'download':
      return (
        <svg {...common}>
          <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
        </svg>
      )
  }
}
