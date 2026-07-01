import {
  LayoutDashboard,
  Layers,
  Users,
  MessageSquareText,
  Settings,
  Sparkles,
} from 'lucide-react'

const nav = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'surfaces', label: 'Surfaces', icon: Layers },
  { key: 'competitors', label: 'Competitors', icon: Users },
  { key: 'prompts', label: 'Prompts', icon: MessageSquareText },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  active,
  onSelect,
}: {
  active: string
  onSelect: (k: string) => void
}) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-white/[0.06] bg-ink-900/60 px-3 py-5 lg:flex">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent shadow-lg shadow-accent/30">
          <Sparkles className="h-4.5 w-4.5 text-white" strokeWidth={2.4} size={18} />
        </div>
        <div>
          <div className="text-sm font-bold tracking-tight text-white">SurfaceIQ</div>
          <div className="text-[10px] font-medium uppercase tracking-widest text-white/35">
            AI Visibility
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {nav.map(({ key, label, icon: Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onSelect(key)}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-accent/12 text-white ring-1 ring-inset ring-accent/25'
                  : 'text-white/55 hover:bg-white/[0.04] hover:text-white/90'
              }`}
            >
              <Icon
                size={17}
                className={isActive ? 'text-accent-soft' : 'text-white/45 group-hover:text-white/70'}
              />
              {label}
              {key !== 'overview' && (
                <span className="ml-auto text-[9px] font-semibold uppercase tracking-wide text-white/25">
                  soon
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-white/[0.06] bg-ink-850 p-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dim text-xs font-bold text-white">
            AS
          </div>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold text-white">Aster Skincare</div>
            <div className="truncate text-[10px] text-white/40">Pro workspace</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
