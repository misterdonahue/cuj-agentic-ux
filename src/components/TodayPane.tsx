import { motion } from 'motion/react'
import {
  sectionOrder,
  sectionLabels,
  productsBySection,
  productById,
} from '../data/products'
import { usePlayback } from '../lib/playback'
import { ProductIcon } from './ProductIcon'

export function TodayPane() {
  const { highlightedProductIds, activeProductId, status } = usePlayback()
  const isAnimating = status === 'playing' || status === 'paused' || status === 'finished'

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-db-border bg-db-surface shadow-2xl">
      <header className="flex h-11 shrink-0 items-center gap-3 border-b border-db-border px-4">
        <div className="flex h-6 w-6 items-center justify-center rounded bg-db-orange text-xs font-bold text-white">
          D
        </div>
        <span className="text-sm font-medium text-db-text">databricks</span>
        <span className="ml-auto rounded bg-db-surface-2 px-2 py-0.5 text-[10px] text-db-muted">
          e2-dogfood
        </span>
      </header>

      <div className="flex min-h-0 flex-1">
        <nav
          className="w-52 shrink-0 overflow-y-auto border-r border-db-border bg-[#0d1117] py-3"
          aria-label="Product navigation"
        >
          {sectionOrder.map((section) => {
            const items = productsBySection[section]
            if (!items?.length) return null
            const label = sectionLabels[section]
            return (
              <div key={section} className="mb-3">
                {label && (
                  <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-db-muted">
                    {label}
                  </div>
                )}
                <ul className="space-y-0.5 px-1.5">
                  {items.map((product) => {
                    const isHighlighted = highlightedProductIds.has(product.id)
                    const isActive = activeProductId === product.id
                    return (
                      <li key={product.id}>
                        <motion.div
                          className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
                            isActive
                              ? 'bg-db-orange/20 text-db-orange-soft ring-1 ring-db-orange/50'
                              : isHighlighted
                                ? 'bg-db-blue/10 text-db-blue'
                                : 'text-db-muted hover:bg-db-surface-2 hover:text-db-text'
                          }`}
                          animate={
                            isActive && isAnimating
                              ? {
                                  boxShadow: [
                                    '0 0 0 0 rgba(255,54,33,0.4)',
                                    '0 0 0 6px rgba(255,54,33,0)',
                                  ],
                                }
                              : {}
                          }
                          transition={{
                            duration: 1.2,
                            repeat: isActive && status === 'playing' ? Infinity : 0,
                          }}
                        >
                          <ProductIcon
                            productId={product.id}
                            className="h-3.5 w-3.5 shrink-0 opacity-80"
                          />
                          <span className="truncate">{product.name}</span>
                        </motion.div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="border-b border-db-border px-5 py-3">
            <h2 className="text-sm font-semibold">Workspace home</h2>
            <p className="text-xs text-db-muted">
              Browse files, recents, and workspace settings
            </p>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <div className="mb-4 grid grid-cols-2 gap-3">
              {['Recents', 'Favorites', 'Shared with me', 'Trash'].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-db-border bg-db-surface-2 p-4"
                >
                  <div className="mb-2 text-xs font-medium">{label}</div>
                  <div className="space-y-2">
                    {[1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-2 rounded bg-db-border/60"
                        style={{ width: `${60 + i * 15}%` }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {isAnimating && activeProductId && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-db-orange/30 bg-db-orange/5 p-4"
              >
                <div className="text-[10px] uppercase tracking-wide text-db-orange-soft">
                  Currently navigating to
                </div>
                <div className="mt-1 text-sm font-medium">
                  {productById[activeProductId]?.name}
                </div>
                <p className="mt-1 text-xs text-db-muted">
                  {productById[activeProductId]?.blurb}
                </p>
              </motion.div>
            )}

            {!isAnimating && (
              <p className="text-xs leading-relaxed text-db-muted">
                Press play to watch how many nav hops a user makes to complete the
                selected journey — each product lights up in the left rail as they
                would have to find it manually.
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
