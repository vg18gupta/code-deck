import type { Language } from '@js-playground/shared'
import eventLoopJs from './event-loop.js?raw'
import eventLoopTs from './event-loop.ts?raw'

export const defaultCode: Record<Language, string> = {
  javascript: eventLoopJs,
  typescript: eventLoopTs,
}
