import { Badge } from './ui'
import type { CompetitorRow } from '../data/mockData'

function sentimentTone(v: number) {
  if (v >= 0.5) return 'positive' as const
  if (v >= 0.35) return 'neutral' as const
  return 'negative' as const
}

export function CompetitorTable({ rows }: { rows: CompetitorRow[] }) {
  const max = Math.max(...rows.map((r) => r.visibility))
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wide text-white/40">
            <th className="py-2.5 pr-4 font-medium">Competitor</th>
            <th className="py-2.5 pr-4 font-medium">Visibility</th>
            <th className="py-2.5 pr-4 font-medium">SoV %</th>
            <th className="py-2.5 pr-4 font-medium">Organic</th>
            <th className="py-2.5 pr-4 font-medium">Paid</th>
            <th className="py-2.5 pr-2 font-medium">Sentiment</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.name}
              className={`border-b border-white/[0.04] transition hover:bg-white/[0.02] ${
                r.isBrand ? 'bg-accent/[0.04]' : ''
              }`}
            >
              <td className="py-3 pr-4">
                <span className="flex items-center gap-2 font-medium text-white/90">
                  {r.name}
                  {r.isBrand && <Badge tone="accent">You</Badge>}
                </span>
              </td>
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(r.visibility / max) * 100}%`,
                        background: r.isBrand ? '#7c6cff' : '#4a4a63',
                      }}
                    />
                  </div>
                  <span className="tabular-nums text-white/80">{r.visibility}</span>
                </div>
              </td>
              <td className="py-3 pr-4 tabular-nums text-white/70">{r.sov.toFixed(1)}%</td>
              <td className="py-3 pr-4 tabular-nums text-white/70">
                {r.organic.toLocaleString()}
              </td>
              <td className="py-3 pr-4 tabular-nums text-white/70">{r.paid}</td>
              <td className="py-3 pr-2">
                <Badge tone={sentimentTone(r.sentiment)}>
                  {r.sentiment >= 0 ? '+' : ''}
                  {r.sentiment.toFixed(2)}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
