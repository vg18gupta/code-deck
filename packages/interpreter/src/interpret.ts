/**
 * Execute `code` with the provided globals in scope.
 *
 * Placeholder implementation: native evaluation via `new Function`.
 * Swap this for a real AST-walking interpreter (e.g. acorn + evaluator)
 * when you need step-through / call-stack visualization — the signature
 * can stay the same.
 */
export function interpret(code: string, globals: Record<string, unknown>): void {
  const names = Object.keys(globals)
  const values = names.map((n) => globals[n])
  const fn = new Function(...names, `"use strict";\n${code}`)
  fn(...values)
}
