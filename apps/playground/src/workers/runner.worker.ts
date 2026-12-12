/// <reference lib="webworker" />
import { run } from '@js-playground/runner'
import type { RunnerEvent, RunnerRequest } from '@js-playground/shared'

declare const self: DedicatedWorkerGlobalScope

self.onmessage = (e: MessageEvent<RunnerRequest>) => {
  const msg = e.data
  if (msg.type === 'run') {
    void run({ runId: msg.runId, code: msg.code, language: msg.language, emit: (event: RunnerEvent) => self.postMessage(event) })
  }
}
