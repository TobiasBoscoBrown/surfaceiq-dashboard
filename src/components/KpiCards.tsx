import { Card, Delta } from './ui'
import { Sparkline } from './Sparkline'
import type { Kpi } from '../data/mockData'

export function KpiCards({ kpis }: { kpis: Kpi[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      {kpis.map((k) => (
        <Card key={k.key} hover className="p-4">
          <div className="flex items-start justify-between">
            <p className="text-[11px] font-medium uppercase tracking-wide text-white/40">
              {k.label}
            </p>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold tracking-tight text-white">{k.value}</span>
            {k.suffix && <span className="text-sm font-medium text-white/35">{k.suffix}</span>}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <Delta value={k.delta} />
            <span className="text-[10px] text-white/35">{k.deltaLabel}</span>
          </div>
          <div className="mt-2">
            <Sparkline data={k.spark} up={k.delta >= 0} />
          </div>
        </Card>
      ))}
    </div>
  )
}
