import type { ReactNode } from 'react'

/** Vertical bar left of the editor. Compose with <SidebarGroup> and <SidebarButton>. */
export function Sidebar({ children }: { children: ReactNode }) {
  return <nav className="sidebar" aria-label="Playground options">{children}</nav>
}

/** A labelled group of related buttons; groups are separated by a divider. */
export function SidebarGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="sidebar__group" role="group" aria-label={label}>
      {children}
    </div>
  )
}

interface SidebarButtonProps {
  /** Tooltip + accessible name. */
  title: string
  active?: boolean
  onClick: () => void
  children: ReactNode
}

export function SidebarButton({ title, active = false, onClick, children }: SidebarButtonProps) {
  return (
    <button
      type="button"
      className={`sidebar__button${active ? ' sidebar__button--active' : ''}`}
      title={title}
      aria-label={title}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
