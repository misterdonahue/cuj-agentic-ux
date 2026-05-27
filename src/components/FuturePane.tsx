import { AnimatePresence, motion } from 'motion/react'
import { productById } from '../data/products'
import { usePlayback, type TraceEvent } from '../lib/playback'
import { getChipColor } from '../lib/productColors'
import { ProductIcon } from './ProductIcon'

function ProductChip({
  productId,
  action,
  isActive,
}: {
  productId: string
  action: string
  isActive: boolean
}) {
  const product = productById[productId]
  if (!product) return null
  const c = getChipColor(productId)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className={`group relative my-1 inline-flex max-w-full items-start gap-2.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-sm transition-colors ${
        isActive
          ? `${c.borderActive} ${c.bgActive} text-db-text ${c.ringActive}`
          : `${c.border} ${c.bg} ${c.text}`
      }`}
    >
      <span
        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
          isActive ? c.iconTileActive : c.iconTile
        }`}
      >
        <ProductIcon
          productId={productId}
          className={`h-3.5 w-3.5 ${c.iconText}`}
          strokeWidth={2}
        />
      </span>
      <span className="flex flex-col gap-0.5 leading-tight">
        <span className="flex items-center gap-1.5">
          <span
            className={`text-[9px] font-semibold uppercase tracking-wider ${c.iconText}`}
          >
            {product.sectionLabel || 'Platform'}
          </span>
          <span className="text-[9px] text-db-muted">·</span>
          <span className="text-[11px] font-semibold text-db-text">
            {product.name}
          </span>
        </span>
        <span className="text-[11px] text-db-muted">{action}</span>
      </span>
    </motion.div>
  )
}

function TypewriterText({ text }: { text: string }) {
  return (
    <motion.span initial={{ opacity: 0.5 }} animate={{ opacity: 1 }}>
      {text.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.012, duration: 0.05 }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
}

function TraceLineRow({ text, isLatest }: { text: string; isLatest: boolean }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      className={`text-sm leading-relaxed ${
        isLatest ? 'text-db-text' : 'text-db-muted'
      }`}
    >
      {isLatest ? <TypewriterText text={text} /> : text}
    </motion.div>
  )
}

function EventRow({
  event,
  isLatest,
  isActiveProduct,
}: {
  event: TraceEvent
  isLatest: boolean
  isActiveProduct: boolean
}) {
  if (event.kind === 'trace') {
    return <TraceLineRow text={event.text} isLatest={isLatest} />
  }
  return (
    <ProductChip
      productId={event.productId}
      action={event.action}
      isActive={isActiveProduct}
    />
  )
}

export function FuturePane() {
  const {
    selectedCuj,
    events,
    activeEventIndex,
    activeProductId,
    status,
  } = usePlayback()

  const visibleEvents = events.slice(0, Math.max(activeEventIndex + 1, 0))
  const isFinished = status === 'finished'

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-db-border bg-db-bg shadow-2xl">
      <header className="shrink-0 border-b border-db-border px-5 py-3">
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-db-teal">
          Agentic UX — Future
        </div>
        <p className="text-xs text-db-muted">
          No left nav. Products surface inline as the agent works.
        </p>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-4">
        <motion.div
          layout
          className="mb-5 rounded-xl border border-db-border bg-db-surface p-4"
        >
          <div className="mb-2 text-[10px] uppercase tracking-wide text-db-muted">
            User prompt
          </div>
          <p className="text-sm leading-relaxed text-db-text">
            {selectedCuj.prompt}
          </p>
        </motion.div>

        <div className="mb-4 space-y-3">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-db-muted">
            Agent trace
          </div>
          <div className="flex flex-col gap-1.5 border-l-2 border-db-border pl-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleEvents.map((event, i) => {
                const key =
                  event.kind === 'trace'
                    ? `${selectedCuj.id}-t-${event.traceIndex}`
                    : `${selectedCuj.id}-p-${event.stepIndex}`
                const isLatest = i === visibleEvents.length - 1
                const isActiveProduct =
                  event.kind === 'product' &&
                  event.productId === activeProductId
                return (
                  <EventRow
                    key={key}
                    event={event}
                    isLatest={isLatest && status === 'playing'}
                    isActiveProduct={isActiveProduct}
                  />
                )
              })}
            </AnimatePresence>
            {status === 'idle' && (
              <p className="text-xs italic text-db-muted">
                Press play to watch the agent trace unfold…
              </p>
            )}
          </div>
        </div>

        <AnimatePresence>
          {isFinished && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl border border-db-teal/40 bg-db-teal/5 p-4"
            >
              <div className="text-xs font-semibold text-db-teal">
                Journey complete
              </div>
              <p className="mt-1 text-sm text-db-text">
                Touched {selectedCuj.productsTouched.length} products:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {selectedCuj.productsTouched.map((pid, i) => {
                  const product = productById[pid]
                  const c = getChipColor(pid)
                  return (
                    <span
                      key={pid}
                      className="flex items-center gap-1.5"
                    >
                      {i > 0 && (
                        <span
                          className="text-[10px] text-db-muted"
                          aria-hidden
                        >
                          →
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border ${c.border} ${c.bg} px-1.5 py-0.5 text-[11px] text-db-text`}
                      >
                        <ProductIcon
                          productId={pid}
                          className={`h-3 w-3 ${c.iconText}`}
                          strokeWidth={2}
                        />
                        {product?.name ?? pid}
                      </span>
                    </span>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
