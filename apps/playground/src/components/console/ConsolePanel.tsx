import type { ConsoleEntry } from '@js-playground/shared'

interface Props {
  entries: ConsoleEntry[]
}

export function ConsolePanel({ entries }: Props) {
  if (entries.length === 0) {
    return <div className="console console--empty">Press Run (⌘/Ctrl + Enter) to execute.</div>
  }
  return (
    <ul className="console">
      {entries.map((entry, i) => (
        <li key={`${entry.id}-${i}`} className={`console__line console__line--${entry.level}`}>
          {entry.args.join(' ')}
        </li>
      ))}
    </ul>
  )
}
