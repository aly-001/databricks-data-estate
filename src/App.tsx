import { useMemo, useState } from 'react'
import { DisplayTab } from './components/DisplayTab'
import { JsonInputTab } from './components/JsonInputTab'
import { PromptTab } from './components/PromptTab'
import { TabNav } from './components/TabNav'
import type { DataMap, TabKey } from './types/datamap'
import { collectColumns, isDataMap } from './utils/datamap'
import { downloadCsv, downloadXlsx } from './utils/export'
import { buildResearchPrompt } from './utils/prompt'

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('prompt')
  const [companyInput, setCompanyInput] = useState('')
  const [copyStatus, setCopyStatus] = useState<string | null>(null)
  const [rawInput, setRawInput] = useState('')
  const [data, setData] = useState<DataMap | null>(null)
  const [error, setError] = useState<string | null>(null)

  const promptText = useMemo(() => buildResearchPrompt(companyInput), [companyInput])
  const columns = useMemo(() => collectColumns(data), [data])

  const parseInput = (input: string): boolean => {
    setError(null)

    try {
      const parsed = JSON.parse(input) as unknown
      if (!isDataMap(parsed)) {
        setError('JSON parsed, but it does not match the expected structure (entity/generated_at/rows[].cells).')
        setData(null)
        return false
      }

      setData(parsed)
      return true
    } catch {
      setError('Invalid JSON. Paste valid JSON and try again.')
      setData(null)
      return false
    }
  }

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText)
      setCopyStatus('Copied')
      window.setTimeout(() => setCopyStatus(null), 1500)
    } catch {
      setCopyStatus('Copy failed')
      window.setTimeout(() => setCopyStatus(null), 1500)
    }
  }

  const goToDisplay = () => {
    const isValid = parseInput(rawInput)
    if (isValid) setActiveTab('display')
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-[1800px] px-4 py-3">
        <header className="mb-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Data Map Viewer</h1>
          <p className="text-sm font-medium text-slate-600">Prompt -&gt; JSON Input -&gt; Full Display</p>
        </header>

        <TabNav activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === 'prompt' ? (
          <PromptTab
            companyInput={companyInput}
            promptText={promptText}
            copyStatus={copyStatus}
            onCompanyChange={setCompanyInput}
            onCopy={handleCopyPrompt}
            onNext={() => setActiveTab('input')}
          />
        ) : null}

        {activeTab === 'input' ? (
          <JsonInputTab
            rawInput={rawInput}
            error={error}
            onInputChange={setRawInput}
            onValidate={() => {
              parseInput(rawInput)
            }}
            onNext={goToDisplay}
          />
        ) : null}

        {activeTab === 'display' ? (
          <DisplayTab
            data={data}
            columns={columns}
            onDownloadCsv={() => {
              if (data) downloadCsv(data, columns)
            }}
            onDownloadXlsx={() => {
              if (data) downloadXlsx(data, columns)
            }}
          />
        ) : null}
      </div>
    </main>
  )
}

export default App
