import type { ConsoleEntry, ConsoleLevel } from '@js-playground/shared'
import type { Scheduler } from '@js-playground/scheduler'
import { formatValue } from './format'

export interface RuntimeOptions {
  scheduler: Scheduler
  onConsole: (entry: ConsoleEntry) => void
  onError: (err: unknown) => void
}

export interface Runtime {
  /** Globals exposed to user code. */
  globals: Record<string, unknown>
}

export function createRuntime({ scheduler, onConsole, onError }: RuntimeOptions): Runtime {
  let nextId = 1
  const emit =
    (level: ConsoleLevel) =>
    (...args: unknown[]) =>
      onConsole({ id: nextId++, level, args: args.map(formatValue), timestamp: Date.now() })

  return {
    globals: {
      console: { log: emit('log'), info: emit('info'), warn: emit('warn'), error: emit('error') },
      setTimeout: (fn: () => void, delay?: number) => scheduler.setTimeout(fn, delay),
      clearTimeout: (id: number) => scheduler.clearTimeout(id),
      queueMicrotask: (fn: () => void) => {
        Promise.resolve().then(fn).catch(onError)
      },
    },
  }
}
