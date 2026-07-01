import { Area, AreaChart, ResponsiveContainer, YAxis } from 'recharts'

export function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const rows = data.map((v, i) => ({ i, v }))
  const color = up ? '#4ade80' : '#fb7185'
  const id = `spark-${up ? 'up' : 'dn'}-${data[0]}-${data.length}`
  return (
    <div className="h-9 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={rows} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis domain={['dataMin', 'dataMax']} hide />
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.8}
            fill={`url(#${id})`}
            isAnimationActive={false}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
