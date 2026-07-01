import { Calendar, ChevronDown, Search } from 'lucide-react'
import type { Surface } from '../data/mockData'
import { SURFACES, SURFACE_COLORS, brands } from '../data/mockData'

export function Topbar({
  selectedBrand,
  onBrand,
  filter,
  onFilter,
}: {
  selectedBrand: string
  onBrand: (b: string) => void
  filter: Surface | 'All'
  onFilter: (f: Surface | 'All') => void
}) {
  const chips: (Surface | 'All')[] = ['All', ...SURFACES]
  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-white/[0.06] bg-ink-950/80 px-5 py-3 backdrop-blur-xl lg:px-7">
      {/* Brand selector */}
      <div className="relative">
        <select
          value={selectedBrand}
          onChange={(e) => onBrand(e.target.value)}
          className="appearance-none rounded-lg border border-white/[0.08] bg-ink-800 py-2 pl-3 pr-9 text-sm font-semibold text-white outline-none transition hover:border-white/20 focus:border-accent/50"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/40"
        />
      </div>

      {/* Surface filter chips */}
      <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-ink-850 p-1">
        {chips.map((c) => {
          const isActive = filter === c
          const dot = c !== 'All' ? SURFACE_COLORS[c] : undefined
          return (
            <button
              key={c}
              onClick={() => onFilter(c)}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                isActive
                  ? 'bg-accent/20 text-white ring-1 ring-inset ring-accent/30'
                  : 'text-white/50 hover:text-white/85'
              }`}
            >
              {dot && (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: dot }}
                />
              )}
              {c}
            </button>
          )
        })}
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35"
          />
          <input
            placeholder="Search prompts…"
            className="w-52 rounded-lg border border-white/[0.06] bg-ink-850 py-2 pl-9 pr-3 text-sm text-white/90 placeholder-white/30 outline-none transition focus:border-accent/40"
          />
        </div>

        <button className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-ink-800 px-3 py-2 text-sm font-medium text-white/80 transition hover:border-white/20">
          <Calendar size={15} className="text-white/50" />
          Last 30 days
          <ChevronDown size={14} className="text-white/40" />
        </button>
      </div>
    </header>
  )
}
