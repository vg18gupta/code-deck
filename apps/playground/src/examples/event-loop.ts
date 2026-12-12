// Types are checked in the editor; they're stripped before running.
interface Step {
  label: string
  order: number
}

const log = (step: Step): void => console.log(`${step.order}: ${step.label}`)

log({ label: 'sync', order: 1 })

setTimeout(() => log({ label: 'timeout', order: 5 }), 0)

Promise.resolve<Step>({ label: 'promise', order: 3 }).then(log)

queueMicrotask(() => log({ label: 'microtask', order: 4 }))

log({ label: 'sync', order: 2 })
