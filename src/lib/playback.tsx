import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { cujs, type CUJ } from '../data/cujs'

export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'finished'

export type TraceEvent =
  | {
      kind: 'trace'
      traceIndex: number
      text: string
    }
  | {
      kind: 'product'
      stepIndex: number
      productId: string
      action: string
      rationale: string
    }

interface PlaybackContextValue {
  selectedCuj: CUJ
  setSelectedCujId: (id: string) => void
  status: PlaybackStatus
  speed: number
  setSpeed: (speed: number) => void
  events: TraceEvent[]
  activeEventIndex: number
  activeStepIndex: number
  activeTraceIndex: number
  activeProductId: string | null
  highlightedProductIds: Set<string>
  play: () => void
  pause: () => void
  restart: () => void
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null)

const BASE_TRACE_MS = 900
const BASE_PRODUCT_MS = 1400

function buildEvents(cuj: CUJ): TraceEvent[] {
  const N = cuj.traceLines.length
  const M = cuj.steps.length
  const events: TraceEvent[] = []
  let traceIdx = 0

  for (let stepIdx = 0; stepIdx < M; stepIdx++) {
    const target = M === 0 ? 0 : Math.floor((stepIdx * N) / M)
    while (traceIdx < target) {
      events.push({
        kind: 'trace',
        traceIndex: traceIdx,
        text: cuj.traceLines[traceIdx],
      })
      traceIdx++
    }
    const step = cuj.steps[stepIdx]
    events.push({
      kind: 'product',
      stepIndex: stepIdx,
      productId: step.productId,
      action: step.action,
      rationale: step.rationale,
    })
  }

  while (traceIdx < N) {
    events.push({
      kind: 'trace',
      traceIndex: traceIdx,
      text: cuj.traceLines[traceIdx],
    })
    traceIdx++
  }

  return events
}

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [selectedId, setSelectedId] = useState(cujs[0].id)
  const selectedCuj = cujs.find((c) => c.id === selectedId) ?? cujs[0]

  const events = useMemo(() => buildEvents(selectedCuj), [selectedCuj])

  const [status, setStatus] = useState<PlaybackStatus>('idle')
  const [speed, setSpeed] = useState(1)
  const [activeEventIndex, setActiveEventIndex] = useState(-1)
  const timerRef = useRef<number | null>(null)
  const speedRef = useRef(speed)
  speedRef.current = speed

  let lastStepIdx = -1
  let lastTraceIdx = -1
  const highlightedProductIds = new Set<string>()
  for (let i = 0; i <= activeEventIndex && i < events.length; i++) {
    const ev = events[i]
    if (ev.kind === 'product') {
      lastStepIdx = ev.stepIndex
      highlightedProductIds.add(ev.productId)
    } else {
      lastTraceIdx = ev.traceIndex
    }
  }
  const activeStepIndex = lastStepIdx
  const activeTraceIndex = lastTraceIdx
  const activeProductId =
    activeStepIndex >= 0 && activeStepIndex < selectedCuj.steps.length
      ? selectedCuj.steps[activeStepIndex].productId
      : null

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const resetPlayback = useCallback(() => {
    clearTimer()
    setActiveEventIndex(-1)
    setStatus('idle')
  }, [clearTimer])

  const setSelectedCujId = useCallback(
    (id: string) => {
      setSelectedId(id)
      resetPlayback()
    },
    [resetPlayback],
  )

  const advanceRef = useRef<() => void>(() => {})

  const schedule = useCallback(
    (fn: () => void, ms: number) => {
      clearTimer()
      timerRef.current = window.setTimeout(fn, ms / speedRef.current)
    },
    [clearTimer],
  )

  const advancePlayback = useCallback(() => {
    setActiveEventIndex((prev) => {
      const next = prev + 1
      if (next >= events.length) {
        setStatus('finished')
        return events.length - 1
      }
      const event = events[next]
      const delay = event.kind === 'product' ? BASE_PRODUCT_MS : BASE_TRACE_MS
      schedule(() => advanceRef.current(), delay)
      return next
    })
  }, [events, schedule])

  advanceRef.current = advancePlayback

  const play = useCallback(() => {
    if (status === 'finished') {
      resetPlayback()
      setStatus('playing')
      schedule(() => advanceRef.current(), 400)
      return
    }
    setStatus('playing')
    schedule(() => advanceRef.current(), 400)
  }, [status, resetPlayback, schedule])

  const pause = useCallback(() => {
    clearTimer()
    setStatus('paused')
  }, [clearTimer])

  const restart = useCallback(() => {
    resetPlayback()
    setStatus('playing')
    schedule(() => advanceRef.current(), 400)
  }, [resetPlayback, schedule])

  useEffect(() => {
    return () => clearTimer()
  }, [clearTimer])

  useEffect(() => {
    resetPlayback()
  }, [selectedId, resetPlayback])

  return (
    <PlaybackContext.Provider
      value={{
        selectedCuj,
        setSelectedCujId,
        status,
        speed,
        setSpeed,
        events,
        activeEventIndex,
        activeStepIndex,
        activeTraceIndex,
        activeProductId,
        highlightedProductIds,
        play,
        pause,
        restart,
      }}
    >
      {children}
    </PlaybackContext.Provider>
  )
}

export function usePlayback() {
  const ctx = useContext(PlaybackContext)
  if (!ctx) throw new Error('usePlayback must be used within PlaybackProvider')
  return ctx
}
