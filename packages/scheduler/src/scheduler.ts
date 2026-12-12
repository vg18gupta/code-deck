export type Task = () => void

interface TimerTask {
  id: number
  runAt: number
  seq: number
  task: Task
}

export interface RunOptions {
  onError: (err: unknown) => void
  /**
   * Resolve after the host engine has flushed its native microtask queue
   * (e.g. `() => new Promise(r => setTimeout(r, 0))`). Needed while user code
   * runs natively, so Promise callbacks run before the next macrotask.
   */
  yieldToHost: () => Promise<void>
  maxTasks?: number
}

/**
 * A deterministic, virtual-time macrotask queue (timers).
 * Microtasks currently use the engine's native queue; once the interpreter
 * evaluates code itself, a microtask queue can move in here too.
 */
export class Scheduler {
  private timers: TimerTask[] = []
  private nextId = 1
  private seq = 0
  private now = 0

  setTimeout(task: Task, delay = 0): number {
    const id = this.nextId++
    this.timers.push({ id, runAt: this.now + Math.max(0, delay), seq: this.seq++, task })
    return id
  }

  clearTimeout(id: number): void {
    this.timers = this.timers.filter((t) => t.id !== id)
  }

  /** Event loop: flush microtasks, run one timer, repeat until idle. */
  async run({ onError, yieldToHost, maxTasks = 10_000 }: RunOptions): Promise<void> {
    await yieldToHost()
    let count = 0
    while (this.timers.length > 0) {
      if (++count > maxTasks) throw new Error(`Scheduler: exceeded ${maxTasks} tasks`)
      this.timers.sort((a, b) => a.runAt - b.runAt || a.seq - b.seq)
      const next = this.timers.shift()!
      this.now = next.runAt
      try {
        next.task()
      } catch (err) {
        onError(err)
      }
      await yieldToHost()
    }
  }
}
