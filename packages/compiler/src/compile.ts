import { transform } from 'sucrase'
import type { Language } from '@js-playground/shared'

export type CompileResult = { ok: true; code: string } | { ok: false; error: string }

/**
 * Turn source into plain JS the interpreter can run.
 * TS: types are stripped only (no type checking — the editor does that).
 */
export function compile(source: string, language: Language): CompileResult {
  if (language === 'javascript') return { ok: true, code: source }
  try {
    const { code } = transform(source, {
      transforms: ['typescript'],
      disableESTransforms: true,
      filePath: 'main.ts',
    })
    return { ok: true, code }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? `SyntaxError: ${err.message}` : String(err) }
  }
}
