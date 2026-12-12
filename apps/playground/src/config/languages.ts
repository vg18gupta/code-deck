import type { Language } from '@js-playground/shared'

export interface LanguageOption {
  id: Language
  /** Short badge text shown in the sidebar. */
  badge: string
  /** Full name for tooltips / screen readers. */
  name: string
  color: string
  textColor: string
}

export const LANGUAGES: LanguageOption[] = [
  { id: 'javascript', badge: 'JS', name: 'JavaScript', color: '#f7df1e', textColor: '#000' },
  { id: 'typescript', badge: 'TS', name: 'TypeScript', color: '#3178c6', textColor: '#fff' },
]
