import { useState } from 'react'
import { AggregateView } from './components/AggregateView'
import { CUJPicker } from './components/CUJPicker'
import { FuturePane } from './components/FuturePane'
import { TodayPane } from './components/TodayPane'
import { PlaybackProvider } from './lib/playback'

type ViewMode = 'journey' | 'aggregate'

function AppContent() {
  const [viewMode, setViewMode] = useState<ViewMode>('journey')

  return (
    <div className="flex h-full min-h-screen flex-col bg-db-bg">
      <header className="shrink-0 border-b border-db-border px-6 py-4">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-db-text">
              CUJ → Agentic UX
            </h1>
            <p className="mt-0.5 text-sm text-db-muted">
              Today&apos;s nav-driven IA vs. tomorrow&apos;s inline product surfacing
            </p>
          </div>
          <div className="flex rounded-lg border border-db-border p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('journey')}
              className={`rounded-md px-3 py-1.5 font-medium transition ${
                viewMode === 'journey'
                  ? 'bg-db-orange text-white'
                  : 'text-db-muted hover:text-db-text'
              }`}
            >
              Journey view
            </button>
            <button
              type="button"
              onClick={() => setViewMode('aggregate')}
              className={`rounded-md px-3 py-1.5 font-medium transition ${
                viewMode === 'aggregate'
                  ? 'bg-db-orange text-white'
                  : 'text-db-muted hover:text-db-text'
              }`}
            >
              Aggregate insights
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-4 px-6 py-4">
        <CUJPicker />

        {viewMode === 'journey' ? (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
            <section aria-label="Today's UX">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-db-muted">
                Today — full left nav
              </div>
              <div className="h-[min(72vh,640px)]">
                <TodayPane />
              </div>
            </section>
            <section aria-label="Future agentic UX">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-db-muted">
                Future — agent trace
              </div>
              <div className="h-[min(72vh,640px)]">
                <FuturePane />
              </div>
            </section>
          </div>
        ) : (
          <AggregateView />
        )}
      </main>

      <footer className="shrink-0 border-t border-db-border px-6 py-3 text-center text-[10px] text-db-muted">
        E2 Dogfood nav + 3 brick food CUJs (PE31, PE39, PE68)
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <PlaybackProvider>
      <AppContent />
    </PlaybackProvider>
  )
}
