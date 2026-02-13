import type { TabKey } from '../types/datamap'

type TabNavProps = {
  activeTab: TabKey
  onChange: (tab: TabKey) => void
}

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: 'prompt', label: 'Prompt' },
  { key: 'input', label: 'JSON Input' },
  { key: 'display', label: 'Full Display' },
]

export function TabNav({ activeTab, onChange }: TabNavProps) {
  return (
    <nav className="sticky top-0 z-10 flex gap-2 border-b border-slate-200 bg-slate-50/95 py-3 backdrop-blur" aria-label="View tabs">
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? 'border-blue-700 bg-blue-600 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
