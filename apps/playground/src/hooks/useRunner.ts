import { useCallback, useEffect, useRef, useState } from 'react'
import type { ConsoleEntry, Language, RunnerEvent, RunnerRequest } from '@js-playground/shared'

const TIMEOUT_MS = 5000

function createWorker() {
  return new Worker(new URL('../workers/runner.worker.ts', import.meta.url), { type: 'module' })
}

export function useRunner() {
  const workerRef = useRef<Worker | null>(null)
  const runIdRef = useRef(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [entries, setEntries] = useState<ConsoleEntry[]>([])
  const [running, setRunning] = useState(false)

  const handleEvent = useCallback((e: MessageEvent<RunnerEvent>) => {
    const event = e.data
    if (event.runId !== runIdRef.current) return // stale run
    switch (event.type) {
      case 'console':
        setEntries((prev) => [...prev, event.entry])
        break
      case 'error':
        setEntries((prev) => [
          ...prev,
          { id: -prev.length - 1, level: 'error', args: [event.message], timestamp: Date.now() },
        ])
        break
      case 'done':
        clearTimeout(timeoutRef.current)
        setRunning(false)
        break
    }
  }, [])

  const spawn = useCallback(() => {
    workerRef.current?.terminate()
    const worker = createWorker()
    worker.onmessage = handleEvent
    workerRef.current = worker
    return worker
  }, [handleEvent])

  useEffect(() => {
    spawn()
    return () => {
      clearTimeout(timeoutRef.current)
      workerRef.current?.terminate()
    }
  }, [spawn])

  const run = useCallback(
    (code: string, language: Language) => {
      const worker = workerRef.current ?? spawn()
      const runId = ++runIdRef.current
      setEntries([])
      setRunning(true)
      worker.postMessage({ type: 'run', runId, code, language } satisfies RunnerRequest)

      // Kill runaway code (e.g. `while (true) {}`) by replacing the worker.
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        spawn()
        setEntries((prev) => [
          ...prev,
          { id: -1e9, level: 'error', args: [`Execution timed out after ${TIMEOUT_MS}ms`], timestamp: Date.now() },
        ])
        setRunning(false)
      }, TIMEOUT_MS)
    },
    [spawn],
  )

  const clear = useCallback(() => setEntries([]), [])

  return { run, clear, entries, running }
}
