/**
 * Bundle Monaco locally (instead of the default CDN copy) so the runtime matches
 * the installed `monaco-editor` types, and works offline.
 */
import * as monaco from 'monaco-editor'
import { loader } from '@monaco-editor/react'
import EditorWorker from 'monaco-editor/editor/editor.worker?worker'
import TsWorker from 'monaco-editor/language/typescript/ts.worker?worker'

self.MonacoEnvironment = {
  getWorker(_workerId, label) {
    if (label === 'typescript' || label === 'javascript') return new TsWorker()
    return new EditorWorker()
  },
}

const compilerOptions: monaco.typescript.CompilerOptions = {
  target: monaco.typescript.ScriptTarget.ESNext,
  strict: true,
  noEmit: true,
  allowNonTsExtensions: true,
  // Treat each file as its own module so main.js and main.ts don't clash on top-level names.
  moduleDetection: 3, // ts.ModuleDetectionKind.Force
}

monaco.typescript.typescriptDefaults.setCompilerOptions(compilerOptions)
monaco.typescript.javascriptDefaults.setCompilerOptions({ ...compilerOptions, allowJs: true, checkJs: false })

loader.config({ monaco })
