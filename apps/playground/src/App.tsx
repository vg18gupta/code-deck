import { useRef } from 'react'
import { Eraser, Play } from 'lucide-react'
import type { Language } from '@js-playground/shared'
import { CodeEditor } from './components/editor'
import { ConsolePanel } from './components/console'
import { Sidebar, SidebarButton, SidebarGroup } from './components/sidebar'
import { LANGUAGES } from './config/languages'
import { useRunner } from './hooks/useRunner'
import { usePersistentState } from './hooks/usePersistentState'
import { defaultCode } from './examples'

export default function App() {
  const [language, setLanguage] = usePersistentState<Language>('playground:language', 'javascript')
  const [codeByLanguage, setCodeByLanguage] = usePersistentState('playground:code', defaultCode)
  const { run, clear, entries, running } = useRunner()

  // Monaco registers the keybinding once on mount, so read the latest values via refs.
  const latest = useRef({ language, codeByLanguage })
  const update = (next: Partial<typeof latest.current>) => {
    latest.current = { ...latest.current, ...next }
  }

  const changeCode = (code: string) => {
    const next = { ...latest.current.codeByLanguage, [latest.current.language]: code }
    update({ codeByLanguage: next })
    setCodeByLanguage(next)
  }
  const changeLanguage = (next: Language) => {
    update({ language: next })
    setLanguage(next)
    clear()
  }
  const runLatest = () => {
    const { language, codeByLanguage } = latest.current
    run(codeByLanguage[language], language)
  }

  return (
    <div className="app">
      <header className="toolbar">
        <h1>{LANGUAGES.find((l) => l.id === language)?.badge} Playground</h1>
        <button type="button" onClick={runLatest} disabled={running}>
          <Play size={16} /> {running ? 'Running…' : 'Run'}
        </button>
        <button type="button" onClick={clear}>
          <Eraser size={16} /> Clear
        </button>
      </header>
      <main className="panes">
        <Sidebar>
          <SidebarGroup label="Language">
            {LANGUAGES.map((l) => (
              <SidebarButton
                key={l.id}
                title={l.name}
                active={language === l.id}
                onClick={() => changeLanguage(l.id)}
              >
                <span className="lang-badge" style={{ background: l.color, color: l.textColor }}>
                  {l.badge}
                </span>
              </SidebarButton>
            ))}
          </SidebarGroup>
          {/* Future options: add another <SidebarGroup> here. */}
        </Sidebar>
        <section className="pane">
          <CodeEditor
            language={language}
            value={codeByLanguage[language]}
            onChange={changeCode}
            onRun={runLatest}
          />
        </section>
        <section className="pane">
          <ConsolePanel entries={entries} />
        </section>
      </main>
    </div>
  )
}
