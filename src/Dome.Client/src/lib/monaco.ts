import { loader } from '@monaco-editor/react'
import * as monaco from 'monaco-editor'

loader.config({ monaco })

export const DOME_MONACO_THEME = 'dome-dark'

let themeDefined = false

export function ensureDomeMonacoTheme() {
  if (themeDefined) return
  const style = getComputedStyle(document.documentElement)
  const token = (name: string) => style.getPropertyValue(name).trim()
  const hex = (name: string, alpha = '') => token(name) + alpha
  const bare = (name: string) => token(name).replace('#', '')

  monaco.editor.defineTheme(DOME_MONACO_THEME, {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'type', foreground: bare('--primary') },
      { token: 'string', foreground: bare('--foreground') },
      { token: 'comment', foreground: bare('--muted-foreground'), fontStyle: 'italic' },
      { token: 'number', foreground: bare('--chart-3') },
      { token: 'keyword', foreground: bare('--chart-3') },
    ],
    colors: {
      'editor.background': hex('--background'),
      'editor.foreground': hex('--foreground'),
      'editorLineNumber.foreground': hex('--muted-foreground'),
      'editorLineNumber.activeForeground': hex('--foreground'),
      'editor.lineHighlightBackground': hex('--muted', '66'),
      'editor.lineHighlightBorder': '#00000000',
      'editor.selectionBackground': hex('--primary', '55'),
      'editor.inactiveSelectionBackground': hex('--primary', '33'),
      'editorCursor.foreground': hex('--primary'),
      'editorIndentGuide.background1': hex('--border'),
      'editorIndentGuide.activeBackground1': hex('--input'),
      'editorWidget.background': hex('--popover'),
      'editorWidget.border': hex('--border'),
      'editorSuggestWidget.background': hex('--popover'),
      'editorSuggestWidget.border': hex('--border'),
      'editorSuggestWidget.foreground': hex('--popover-foreground'),
      'editorSuggestWidget.selectedBackground': hex('--muted'),
      'editorHoverWidget.background': hex('--popover'),
      'editorHoverWidget.border': hex('--border'),
      'scrollbarSlider.background': hex('--input', '33'),
      'scrollbarSlider.hoverBackground': hex('--input', '66'),
      'scrollbarSlider.activeBackground': hex('--input', '99'),
      'focusBorder': '#00000000',
    },
  })
  themeDefined = true
}
