import type { ConsoleEntry } from './console'
import type { Language } from './language'

/** Main thread → worker */
export type RunnerRequest = { type: 'run'; runId: number; code: string; language: Language }

/** Worker → main thread */
export type RunnerEvent =
  | { type: 'console'; runId: number; entry: ConsoleEntry }
  | { type: 'error'; runId: number; message: string }
  | { type: 'done'; runId: number; durationMs: number }
