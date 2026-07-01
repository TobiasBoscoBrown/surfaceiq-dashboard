import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Surface } from '../data/mockData'
import { SURFACES, SURFACE_COLORS } from '../data/mockData'

const axis = { stroke: '#3a3a4d', fontSize: 11, tickLine: false }
const grid = '#1c1c29'

const tooltipStyle = {
  background: '#101018',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 12,
  fontSize: 12,
  color: '#e7e7ef',
  boxShadow: '0 20px 40px -20px rgba(0,0,0,0.8)',
}

type VisPoint = { day: string; ChatGPT: number; Gemini: number; Perplexity: number }

export function VisibilityLineChart({
  data,
  active,
}: {
  data: VisPoint[]
  active: Surface[]
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid stroke={grid} vertical={false} />
        <XAxis dataKey="day" {...axis} interval={5} minTickGap={16} />
        <YAxis {...axis} domain={[0, 100]} width={40} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#33334a' }} />
        <Legend
          iconType="plainline"
          wrapperStyle={{ fontSize: 12, paddingTop: 8, color: '#9a9ab0' }}
        />
        {SURFACES.filter((s) => active.includes(s)).map((s) => (
          <Line
            key={s}
            type="monotone"
            dataKey={s}
            stroke={SURFACE_COLORS[s]}
            strokeWidth={2.2}
            dot={false}
            activeDot={{ r: 4 }}
            isAnimationActive={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}

export function PlacementsChart({
  data,
}: {
  data: { surface: Surface; organic: number; paid: number }[]
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="gOrg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c6cff" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#7c6cff" stopOpacity={0.05} />
          </linearGradient>
          <linearGradient id="gPaid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={grid} vertical={false} />
        <XAxis dataKey="surface" {...axis} />
        <YAxis {...axis} width={40} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(124,108,255,0.05)' }} />
        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Area
          type="monotone"
          dataKey="organic"
          name="Organic"
          stackId="1"
          stroke="#7c6cff"
          strokeWidth={2}
          fill="url(#gOrg)"
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="paid"
          name="Paid"
          stackId="1"
          stroke="#38bdf8"
          strokeWidth={2}
          fill="url(#gPaid)"
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function SovBarChart({
  data,
}: {
  data: { name: string; sov: number; isBrand?: boolean }[]
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        layout="vertical"
        data={data}
        margin={{ top: 4, right: 24, left: 8, bottom: 0 }}
      >
        <CartesianGrid stroke={grid} horizontal={false} />
        <XAxis type="number" {...axis} domain={[0, 32]} unit="%" />
        <YAxis
          type="category"
          dataKey="name"
          {...axis}
          width={110}
          tick={{ fontSize: 11, fill: '#c7c7d6' }}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ fill: 'rgba(124,108,255,0.05)' }}
          formatter={(v: number) => [`${v}%`, 'Share of Voice']}
        />
        <Bar dataKey="sov" radius={[0, 6, 6, 0]} barSize={20} isAnimationActive={false}>
          {data.map((d, i) => (
            <Cell key={i} fill={d.isBrand ? '#7c6cff' : '#33334a'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function SentimentDonut({
  data,
}: {
  data: { label: string; value: number; color: string }[]
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, '']} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          cx="50%"
          cy="50%"
          innerRadius={62}
          outerRadius={96}
          paddingAngle={2}
          stroke="none"
          isAnimationActive={false}
        >
          {data.map((d, i) => (
            <Cell key={i} fill={d.color} />
          ))}
        </Pie>
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          wrapperStyle={{ fontSize: 12, paddingTop: 4 }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
