export type ConsoleLevel = 'log' | 'info' | 'warn' | 'error'

export interface ConsoleEntry {
  id: number
  level: ConsoleLevel
  /** Values already serialized for display — they cross the worker boundary. */
  args: string[]
  timestamp: number
}
