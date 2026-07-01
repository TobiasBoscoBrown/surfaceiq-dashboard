import { useMemo, useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { KpiCards } from './components/KpiCards'
import { Card, SectionTitle, Badge } from './components/ui'
import {
  VisibilityLineChart,
  PlacementsChart,
  SovBarChart,
  SentimentDonut,
} from './components/Charts'
import { PromptTable } from './components/PromptTable'
import { CompetitorTable } from './components/CompetitorTable'
import type { Surface } from './data/mockData'
import {
  SURFACES,
  visibilityOverTime,
  placementsBySurface,
  shareOfVoice,
  sentiment,
  kpis,
  promptRows,
  competitorRows,
  totalOrganic,
  totalPaid,
} from './data/mockData'
import { Info, TrendingUp } from 'lucide-react'

export default function App() {
  const [nav, setNav] = useState('overview')
  const [brand, setBrand] = useState('Aster Skincare')
  const [filter, setFilter] = useState<Surface | 'All'>('All')

  const activeSurfaces: Surface[] = filter === 'All' ? SURFACES : [filter]

  const placements = useMemo(
    () => placementsBySurface.filter((p) => activeSurfaces.includes(p.surface)),
    [activeSurfaces],
  )
  const prompts = useMemo(
    () => promptRows.filter((p) => activeSurfaces.includes(p.surface)),
    [activeSurfaces],
  )

  return (
    <div className="flex min-h-screen">
      <Sidebar active={nav} onSelect={setNav} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          selectedBrand={brand}
          onBrand={setBrand}
          filter={filter}
          onFilter={setFilter}
        />

        <main className="mx-auto w-full max-w-[1500px] flex-1 px-5 py-6 lg:px-7">
          {/* Page header */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-bold tracking-tight text-white">Overview</h1>
                <Badge tone="accent">
                  <Info size={11} /> Demo data
                </Badge>
              </div>
              <p className="mt-1 text-sm text-white/45">
                How {brand} appears across AI answer surfaces —{' '}
                {filter === 'All' ? 'all surfaces' : filter} · Last 30 days
              </p>
            </div>
            <div className="hidden items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-300 sm:flex">
              <TrendingUp size={14} />
              Visibility up 6.4% this period
            </div>
          </div>

          {/* KPI row */}
          <KpiCards kpis={kpis} />

          {/* Row: line chart + donut */}
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
            <Card hover className="p-5 xl:col-span-2">
              <SectionTitle
                title="Visibility over time"
                subtitle="Daily visibility score per AI surface (0–100)"
                action={
                  <div className="flex items-center gap-3 text-[11px] text-white/50">
                    {SURFACES.filter((s) => activeSurfaces.includes(s)).map((s) => (
                      <span key={s} className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            background:
                              s === 'ChatGPT'
                                ? '#7c6cff'
                                : s === 'Gemini'
                                  ? '#38bdf8'
                                  : '#f0a35e',
                          }}
                        />
                        {s}
                      </span>
                    ))}
                  </div>
                }
              />
              <VisibilityLineChart data={visibilityOverTime} active={activeSurfaces} />
            </Card>

            <Card hover className="p-5">
              <SectionTitle
                title="Sentiment breakdown"
                subtitle="Across all AI-surfaced mentions"
              />
              <SentimentDonut data={sentiment} />
            </Card>
          </div>

          {/* Row: placements + SoV */}
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Card hover className="p-5">
              <SectionTitle
                title="Organic vs Paid placements"
                subtitle={`${totalOrganic.toLocaleString()} organic · ${totalPaid} paid this period`}
              />
              <PlacementsChart data={placements} />
            </Card>

            <Card hover className="p-5">
              <SectionTitle
                title="Share of Voice vs Competitors"
                subtitle="% of AI answers mentioning each brand"
              />
              <SovBarChart data={shareOfVoice} />
            </Card>
          </div>

          {/* Prompt-level citations */}
          <div className="mt-4">
            <Card hover className="p-5">
              <SectionTitle
                title="Prompt-level citations"
                subtitle="Where and how the brand shows up for high-intent prompts"
              />
              <PromptTable rows={prompts} />
            </Card>
          </div>

          {/* Competitor benchmark */}
          <div className="mt-4">
            <Card hover className="p-5">
              <SectionTitle
                title="Competitor benchmark"
                subtitle="Head-to-head across core visibility metrics"
              />
              <CompetitorTable rows={competitorRows} />
            </Card>
          </div>

          {/* Footer */}
          <footer className="mt-8 border-t border-white/[0.06] pt-5 text-center text-xs text-white/30">
            Built by Tobias Brown as a working demo for ahmed hashim's AI Brand Performance
            Dashboard brief. Figures are illustrative demo data.
          </footer>
        </main>
      </div>
    </div>
  )
}
