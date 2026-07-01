import type { ReactNode } from 'react'

export function Card({
  children,
  className = '',
  hover = false,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <div className={`card ${hover ? 'card-hover' : ''} ${className}`}>{children}</div>
  )
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h3 className="text-sm font-semibold tracking-tight text-white">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-white/45">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'positive' | 'neutral' | 'negative' | 'accent' | 'muted'
}) {
  const tones: Record<string, string> = {
    positive: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
    neutral: 'bg-slate-400/10 text-slate-300 ring-slate-400/20',
    negative: 'bg-rose-400/10 text-rose-300 ring-rose-400/20',
    accent: 'bg-accent/15 text-accent-soft ring-accent/25',
    muted: 'bg-white/5 text-white/45 ring-white/10',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

export function Delta({ value, className = '' }: { value: number; className?: string }) {
  const up = value >= 0
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
        up ? 'text-emerald-400' : 'text-rose-400'
      } ${className}`}
    >
      {up ? '▲' : '▼'} {Math.abs(value).toFixed(1)}%
    </span>
  )
}
