import { cujs } from '../data/cujs'
import { productById } from '../data/products'
import { usePlayback } from '../lib/playback'
import { getChipColor } from '../lib/productColors'
import { ProductIcon } from './ProductIcon'

export function CUJPicker() {
  const {
    selectedCuj,
    setSelectedCujId,
    status,
    speed,
    setSpeed,
    play,
    pause,
    restart,
    activeProductId,
  } = usePlayback()

  const isPlaying = status === 'playing'

  return (
    <div className="rounded-xl border border-db-border bg-db-surface px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <label className="flex items-center gap-2 text-xs">
            <span className="shrink-0 font-medium text-db-muted">CUJ</span>
            <select
              value={selectedCuj.id}
              onChange={(e) => setSelectedCujId(e.target.value)}
              className="min-w-[280px] rounded-md border border-db-border bg-db-surface-2 px-2 py-1.5 text-sm text-db-text outline-none focus:border-db-orange/60"
            >
              {cujs.map((cuj) => (
                <option key={cuj.id} value={cuj.id}>
                  {cuj.peNumber}: {cuj.title}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={isPlaying ? pause : play}
              className="rounded-md bg-db-orange px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-db-orange-soft"
            >
              {isPlaying ? 'Pause' : status === 'finished' ? 'Replay' : 'Play'}
            </button>
            <button
              type="button"
              onClick={restart}
              className="rounded-md border border-db-border px-3 py-1.5 text-xs text-db-muted transition hover:border-db-orange/40 hover:text-db-text"
            >
              Restart
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-db-muted">
            Speed
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="rounded-md border border-db-border bg-db-surface-2 px-2 py-1 text-xs text-db-text outline-none"
            >
              <option value={0.5}>0.5×</option>
              <option value={1}>1×</option>
              <option value={1.5}>1.5×</option>
              <option value={2}>2×</option>
            </select>
          </label>
        </div>

        <div
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
            status === 'playing'
              ? 'bg-db-teal/20 text-db-teal'
              : status === 'finished'
                ? 'bg-db-blue/20 text-db-blue'
                : 'bg-db-surface-2 text-db-muted'
          }`}
        >
          {status}
        </div>
      </div>

      <div className="mt-3 border-t border-db-border pt-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-xs font-semibold text-db-orange-soft">
            {selectedCuj.peNumber} · {selectedCuj.category}
          </span>
          <span className="text-xs text-db-muted">by {selectedCuj.author}</span>
          <span className="text-xs text-db-muted">
            {selectedCuj.steps.length} steps · {selectedCuj.productsTouched.length}{' '}
            products
          </span>
        </div>
        <div className="mt-1 text-xs font-medium text-db-text">{selectedCuj.persona}</div>
        <p className="mt-1 text-sm leading-relaxed text-db-text">
          {selectedCuj.summary}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {selectedCuj.productsTouched.map((pid, i) => {
            const product = productById[pid]
            const c = getChipColor(pid)
            const isActive = pid === activeProductId
            return (
              <span key={pid} className="flex items-center gap-1.5">
                {i > 0 && (
                  <span className="text-[10px] text-db-muted" aria-hidden>
                    →
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] transition-colors ${
                    isActive
                      ? `${c.borderActive} ${c.bgActive} text-db-text ${c.ringActive}`
                      : `${c.border} ${c.bg} ${c.text}`
                  }`}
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
      </div>
    </div>
  )
}
