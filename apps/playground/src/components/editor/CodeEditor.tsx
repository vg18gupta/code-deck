import Editor from '@monaco-editor/react'
import type { Language } from '@js-playground/shared'
import './setupMonaco'

interface Props {
  language: Language
  value: string
  onChange: (value: string) => void
  onRun: () => void
}

const FILE_PATH: Record<Language, string> = {
  javascript: 'file:///main.js',
  typescript: 'file:///main.ts',
}

export function CodeEditor({ language, value, onChange, onRun }: Props) {
  return (
    <Editor
      height="100%"
      theme="vs-dark"
      // A path per language gives each its own model (undo history, TS diagnostics).
      path={FILE_PATH[language]}
      language={language}
      value={value}
      onChange={(v) => onChange(v ?? '')}
      onMount={(editor, monaco) => {
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, onRun)
      }}
      options={{ minimap: { enabled: false }, fontSize: 14, tabSize: 2, automaticLayout: true }}
    />
  )
}
