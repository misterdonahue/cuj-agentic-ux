import { useMemo, useState } from 'react'
import {
  getCategoryCoverage,
  getMaxTouchCount,
  getProductTouchCounts,
  getTransitions,
} from '../lib/analysis'
import { productById } from '../data/products'

type Tab = 'touches' | 'coverage' | 'transitions'

export function AggregateView() {
  const [tab, setTab] = useState<Tab>('touches')

  const touchCounts = useMemo(() => getProductTouchCounts(), [])
  const coverage = useMemo(() => getCategoryCoverage(), [])
  const transitions = useMemo(() => getTransitions().slice(0, 8), [])
  const maxCount = useMemo(() => getMaxTouchCount(), [])

  const tabs: { id: Tab; label: string }[] = [
    { id: 'touches', label: 'Product touches' },
    { id: 'coverage', label: 'Category coverage' },
    { id: 'transitions', label: 'Top transitions' },
  ]

  return (
    <div className="rounded-xl border border-db-border bg-db-surface">
      <div className="flex items-center gap-1 border-b border-db-border px-3 pt-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-t-md px-3 py-2 text-xs font-medium transition ${
              tab === t.id
                ? 'bg-db-surface-2 text-db-text'
                : 'text-db-muted hover:text-db-text'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {tab === 'touches' && (
          <div className="space-y-2">
            <p className="mb-3 text-xs text-db-muted">
              How often each IA product appears across all brick food CUJs.
            </p>
            {touchCounts.map(({ productId, count }) => {
              const name = productById[productId]?.name ?? productId
              const pct = (count / maxCount) * 100
              return (
                <div key={productId} className="flex items-center gap-3">
                  <span className="w-36 shrink-0 truncate text-xs text-db-text">
                    {name}
                  </span>
                  <div className="relative h-5 flex-1 overflow-hidden rounded bg-db-surface-2">
                    <div
                      className="absolute inset-y-0 left-0 rounded bg-gradient-to-r from-db-orange to-db-orange-soft transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right text-xs tabular-nums text-db-muted">
                    {count}
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {tab === 'coverage' && (
          <div>
            <p className="mb-4 text-xs text-db-muted">
              Share of products touched per category (of total products in category).
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <DonutChart coverage={coverage} />
              <div className="space-y-2">
                {coverage.map((c) => (
                  <div key={c.category} className="flex items-center gap-2 text-xs">
                    <span className="w-32 text-db-muted">{c.category}</span>
                    <span className="tabular-nums text-db-text">
                      {c.touched}/{c.total}
                    </span>
                    <span className="text-db-orange-soft">{c.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'transitions' && (
          <div>
            <p className="mb-3 text-xs text-db-muted">
              Most common product-to-product hops across journeys.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-db-muted">
                    <th className="pb-2 pr-4 font-medium">From</th>
                    <th className="pb-2 pr-4 font-medium">To</th>
                    <th className="pb-2 font-medium">Count</th>
                  </tr>
                </thead>
                <tbody>
                  {transitions.map((t) => (
                    <tr key={`${t.from}-${t.to}`} className="border-t border-db-border/60">
                      <td className="py-2 pr-4 text-db-text">
                        {productById[t.from]?.name ?? t.from}
                      </td>
                      <td className="py-2 pr-4 text-db-text">
                        {productById[t.to]?.name ?? t.to}
                      </td>
                      <td className="py-2 tabular-nums text-db-orange-soft">{t.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function DonutChart({
  coverage,
}: {
  coverage: ReturnType<typeof getCategoryCoverage>
}) {
  const colors = [
    '#ff3621',
    '#1b76ff',
    '#00a972',
    '#ff6b4a',
    '#6366f1',
    '#f59e0b',
    '#8b949e',
  ]
  const totalTouched = coverage.reduce((s, c) => s + c.touched, 0)
  const totalProducts = coverage.reduce((s, c) => s + c.total, 0)
  const overallPct = totalProducts
    ? Math.round((totalTouched / totalProducts) * 100)
    : 0

  let cumulative = 0
  const segments = coverage
    .filter((c) => c.touched > 0)
    .map((c, i) => {
      const start = cumulative
      cumulative += c.touched
      return { ...c, start, color: colors[i % colors.length] }
    })

  const r = 52
  const cx = 60
  const cy = 60
  const circ = 2 * Math.PI * r

  return (
    <svg width={120} height={120} viewBox="0 0 120 120" aria-hidden>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#30363d"
        strokeWidth={14}
      />
      {segments.map((seg) => {
        const len = (seg.touched / totalTouched) * circ
        const offset = (seg.start / totalTouched) * circ
        return (
          <circle
            key={seg.category}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={14}
            strokeDasharray={`${len} ${circ - len}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        )
      })}
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-db-text text-lg font-semibold"
        fontSize={18}
      >
        {overallPct}%
      </text>
    </svg>
  )
}
