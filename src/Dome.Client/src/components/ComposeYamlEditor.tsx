import Editor from '@monaco-editor/react'

import { DOME_MONACO_THEME, ensureDomeMonacoTheme } from '@/lib/monaco'

type ComposeYamlEditorProps = {
  value: string
  onChange: (value: string) => void
  readOnly?: boolean
}

export function ComposeYamlEditor({
  value,
  onChange,
  readOnly = false,
}: Readonly<ComposeYamlEditorProps>) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Editor
        height="55vh"
        defaultLanguage="yaml"
        theme={DOME_MONACO_THEME}
        beforeMount={ensureDomeMonacoTheme}
        value={value}
        onChange={(next: string | undefined) => onChange(next ?? '')}
        options={{
          minimap: { enabled: false },
          fontFamily: getComputedStyle(document.documentElement)
            .getPropertyValue('--font-mono')
            .trim(),
          fontSize: 13,
          lineHeight: 20,
          fontLigatures: false,
          padding: { top: 8, bottom: 8 },
          renderLineHighlight: 'line',
          scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
          wordWrap: 'on',
          scrollBeyondLastLine: false,
          readOnly,
          automaticLayout: true,
          tabSize: 2,
        }}
      />
    </div>
  )
}
