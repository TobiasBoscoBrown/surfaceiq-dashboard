// SurfaceIQ — illustrative mock data for the AI Brand Performance Dashboard.
// All figures are coherent across charts and tables (demo data only).

export type Surface = 'ChatGPT' | 'Gemini' | 'Perplexity'
export const SURFACES: Surface[] = ['ChatGPT', 'Gemini', 'Perplexity']

export const SURFACE_COLORS: Record<Surface, string> = {
  ChatGPT: '#7c6cff',
  Gemini: '#38bdf8',
  Perplexity: '#f0a35e',
}

export const brand = {
  name: 'Aster Skincare',
  handle: 'aster.co',
}

export const brands = ['Aster Skincare', 'Lumen Beauty', 'Northwind Labs']

// ---- Time series: daily visibility per surface over the last 30 days ----
type Point = { day: string; date: string; ChatGPT: number; Gemini: number; Perplexity: number }

function buildTimeSeries(): Point[] {
  const base: Record<Surface, number> = { ChatGPT: 61, Gemini: 48, Perplexity: 54 }
  const drift: Record<Surface, number> = { ChatGPT: 0.42, Gemini: 0.55, Perplexity: 0.28 }
  const wobble = [0, 2, -1, 3, 1, -2, 4, 2, -1, 3, 5, 2, -3, 1, 4, 6, 3, -1, 2, 5, 7, 4, 2, 6, 3, 8, 5, 3, 7, 6]
  const out: Point[] = []
  const end = new Date('2026-06-30T00:00:00Z')
  for (let i = 29; i >= 0; i--) {
    const d = new Date(end)
    d.setUTCDate(end.getUTCDate() - i)
    const idx = 29 - i
    const w = wobble[idx]
    const mk = (s: Surface, phase: number) =>
      Math.round(
        Math.min(
          96,
          Math.max(20, base[s] + drift[s] * idx + w + Math.sin((idx + phase) / 3) * 3),
        ),
      )
    out.push({
      day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      date: d.toISOString().slice(0, 10),
      ChatGPT: mk('ChatGPT', 0),
      Gemini: mk('Gemini', 2),
      Perplexity: mk('Perplexity', 4),
    })
  }
  return out
}

export const visibilityOverTime = buildTimeSeries()

// ---- Organic vs Paid placements by surface ----
export const placementsBySurface: { surface: Surface; organic: number; paid: number }[] = [
  { surface: 'ChatGPT', organic: 428, paid: 96 },
  { surface: 'Gemini', organic: 312, paid: 71 },
  { surface: 'Perplexity', organic: 274, paid: 45 },
]

export const totalOrganic = placementsBySurface.reduce((a, b) => a + b.organic, 0) // 1014
export const totalPaid = placementsBySurface.reduce((a, b) => a + b.paid, 0) // 212

// ---- Share of Voice vs competitors ----
export const shareOfVoice: { name: string; sov: number; isBrand?: boolean }[] = [
  { name: 'Aster Skincare', sov: 27.4, isBrand: true },
  { name: 'Lumen Beauty', sov: 22.1 },
  { name: 'Northwind Labs', sov: 18.6 },
  { name: 'Verde Naturals', sov: 17.3 },
  { name: 'Solene Co.', sov: 14.6 },
]

// ---- Sentiment breakdown ----
export const sentiment: { label: string; value: number; color: string }[] = [
  { label: 'Positive', value: 64, color: '#4ade80' },
  { label: 'Neutral', value: 28, color: '#94a3b8' },
  { label: 'Negative', value: 8, color: '#fb7185' },
]

// ---- KPI cards ----
export type Kpi = {
  key: string
  label: string
  value: string
  raw: number
  delta: number // percent vs prior period
  deltaLabel: string
  spark: number[]
  suffix?: string
}

const spark = (seed: number[]) => seed

export const kpis: Kpi[] = [
  {
    key: 'visibility',
    label: 'Overall Visibility Score',
    value: '72',
    raw: 72,
    delta: 6.4,
    deltaLabel: 'vs prior 30d',
    suffix: '/100',
    spark: spark([58, 60, 59, 63, 62, 66, 68, 67, 70, 72]),
  },
  {
    key: 'sov',
    label: 'Share of Voice',
    value: '27.4',
    raw: 27.4,
    delta: 3.1,
    deltaLabel: 'vs prior 30d',
    suffix: '%',
    spark: spark([23, 24, 23.5, 25, 24.8, 26, 26.4, 27, 27.1, 27.4]),
  },
  {
    key: 'organic',
    label: 'Organic Mentions',
    value: '1,014',
    raw: 1014,
    delta: 9.2,
    deltaLabel: 'vs prior 30d',
    spark: spark([840, 862, 878, 905, 921, 948, 967, 985, 1001, 1014]),
  },
  {
    key: 'paid',
    label: 'Paid Placements',
    value: '212',
    raw: 212,
    delta: -2.7,
    deltaLabel: 'vs prior 30d',
    spark: spark([224, 220, 222, 218, 219, 216, 214, 213, 214, 212]),
  },
  {
    key: 'sentiment',
    label: 'Avg Sentiment',
    value: '+0.62',
    raw: 0.62,
    delta: 1.8,
    deltaLabel: 'vs prior 30d',
    spark: spark([0.52, 0.54, 0.53, 0.56, 0.57, 0.58, 0.59, 0.6, 0.61, 0.62]),
  },
]

// ---- Prompt-level citations ----
export type Cited = 'Cited' | 'Not cited'
export type SentimentTag = 'Positive' | 'Neutral' | 'Negative'
export type PromptRow = {
  prompt: string
  surface: Surface
  position: number | '—'
  cited: Cited
  sentiment: SentimentTag
  trend: number
}

export const promptRows: PromptRow[] = [
  { prompt: 'best gentle cleanser for sensitive skin', surface: 'ChatGPT', position: 1, cited: 'Cited', sentiment: 'Positive', trend: 4 },
  { prompt: 'affordable vitamin C serum that actually works', surface: 'Perplexity', position: 2, cited: 'Cited', sentiment: 'Positive', trend: 2 },
  { prompt: 'fragrance-free moisturizer for eczema', surface: 'Gemini', position: 3, cited: 'Cited', sentiment: 'Neutral', trend: 1 },
  { prompt: 'clean skincare brands worth the price', surface: 'ChatGPT', position: 4, cited: 'Cited', sentiment: 'Positive', trend: 3 },
  { prompt: 'niacinamide vs retinol for beginners', surface: 'Perplexity', position: 6, cited: 'Not cited', sentiment: 'Neutral', trend: -1 },
  { prompt: 'sunscreen that does not leave white cast', surface: 'Gemini', position: 2, cited: 'Cited', sentiment: 'Positive', trend: 5 },
  { prompt: 'skincare routine for oily acne-prone skin', surface: 'ChatGPT', position: 5, cited: 'Not cited', sentiment: 'Negative', trend: -2 },
  { prompt: 'is Aster Skincare cruelty free', surface: 'Perplexity', position: 1, cited: 'Cited', sentiment: 'Positive', trend: 2 },
]

// ---- Competitor benchmark ----
export type CompetitorRow = {
  name: string
  visibility: number
  sov: number
  organic: number
  paid: number
  sentiment: number
  isBrand?: boolean
}

export const competitorRows: CompetitorRow[] = [
  { name: 'Aster Skincare', visibility: 72, sov: 27.4, organic: 1014, paid: 212, sentiment: 0.62, isBrand: true },
  { name: 'Lumen Beauty', visibility: 68, sov: 22.1, organic: 902, paid: 188, sentiment: 0.54 },
  { name: 'Northwind Labs', visibility: 61, sov: 18.6, organic: 741, paid: 143, sentiment: 0.41 },
  { name: 'Verde Naturals', visibility: 57, sov: 17.3, organic: 688, paid: 97, sentiment: 0.48 },
  { name: 'Solene Co.', visibility: 49, sov: 14.6, organic: 542, paid: 61, sentiment: 0.33 },
]
