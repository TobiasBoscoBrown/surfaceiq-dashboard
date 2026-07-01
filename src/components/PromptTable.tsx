import { Badge } from './ui'
import type { PromptRow } from '../data/mockData'
import { SURFACE_COLORS } from '../data/mockData'

function sentimentTone(s: PromptRow['sentiment']) {
  return s === 'Positive' ? 'positive' : s === 'Negative' ? 'negative' : 'neutral'
}

export function PromptTable({ rows }: { rows: PromptRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wide text-white/40">
            <th className="py-2.5 pr-4 font-medium">Prompt</th>
            <th className="py-2.5 pr-4 font-medium">Surface</th>
            <th className="py-2.5 pr-4 font-medium">Position</th>
            <th className="py-2.5 pr-4 font-medium">Cited?</th>
            <th className="py-2.5 pr-4 font-medium">Sentiment</th>
            <th className="py-2.5 pr-2 text-right font-medium">Trend</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
            >
              <td className="max-w-[280px] truncate py-3 pr-4 font-medium text-white/90">
                {r.prompt}
              </td>
              <td className="py-3 pr-4">
                <span className="inline-flex items-center gap-1.5 text-white/70">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: SURFACE_COLORS[r.surface] }}
                  />
                  {r.surface}
                </span>
              </td>
              <td className="py-3 pr-4 text-white/70">
                {r.position === '—' ? '—' : `#${r.position}`}
              </td>
              <td className="py-3 pr-4">
                {r.cited === 'Cited' ? (
                  <Badge tone="accent">Cited</Badge>
                ) : (
                  <Badge tone="muted">Not cited</Badge>
                )}
              </td>
              <td className="py-3 pr-4">
                <Badge tone={sentimentTone(r.sentiment)}>{r.sentiment}</Badge>
              </td>
              <td className="py-3 pr-2 text-right">
                <span
                  className={`text-xs font-semibold ${
                    r.trend >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {r.trend >= 0 ? '▲' : '▼'} {Math.abs(r.trend)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
