import type { Language, RunnerEvent } from '@js-playground/shared'
import { compile } from '@js-playground/compiler'
import { Scheduler } from '@js-playground/scheduler'
import { createRuntime } from '@js-playground/runtime'
import { interpret } from '@js-playground/interpreter'

export interface RunOptions {
  runId: number
  code: string
  language: Language
  emit: (event: RunnerEvent) => void
}

/** Wire compiler + scheduler + runtime + interpreter together and run one program to completion. */
export async function run({ runId, code, language, emit }: RunOptions): Promise<void> {
  const start = performance.now()
  const reportError = (err: unknown) =>
    emit({ type: 'error', runId, message: err instanceof Error ? `${err.name}: ${err.message}` : String(err) })

  const compiled = compile(code, language)
  if (!compiled.ok) {
    emit({ type: 'error', runId, message: compiled.error })
    emit({ type: 'done', runId, durationMs: performance.now() - start })
    return
  }

  const scheduler = new Scheduler()
  const runtime = createRuntime({
    scheduler,
    onConsole: (entry) => emit({ type: 'console', runId, entry }),
    onError: reportError,
  })

  try {
    interpret(compiled.code, runtime.globals)
  } catch (err) {
    reportError(err) // like real JS: a top-level throw doesn't cancel already-queued tasks
  }

  try {
    await scheduler.run({
      onError: reportError,
      yieldToHost: () => new Promise((resolve) => setTimeout(resolve, 0)),
    })
  } catch (err) {
    reportError(err)
  }

  emit({ type: 'done', runId, durationMs: performance.now() - start })
}
