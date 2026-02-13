type PromptTabProps = {
  companyInput: string
  promptText: string
  copyStatus: string | null
  onCompanyChange: (value: string) => void
  onCopy: () => void
  onNext: () => void
}

export function PromptTab({
  companyInput,
  promptText,
  copyStatus,
  onCompanyChange,
  onCopy,
  onNext,
}: PromptTabProps) {
  return (
    <section className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <label htmlFor="company-input" className="mb-2 block text-sm font-semibold text-slate-800">
        Company / Domain
      </label>
      <input
        id="company-input"
        value={companyInput}
        onChange={(event) => onCompanyChange(event.target.value)}
        placeholder="e.g. mistplay.com"
        className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-200 transition focus:ring"
      />

      <label htmlFor="prompt-output" className="mb-2 block text-sm font-semibold text-slate-800">
        Generated Prompt
      </label>
      <textarea
        id="prompt-output"
        value={promptText}
        readOnly
        spellCheck={false}
        className="min-h-[22rem] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs leading-5 text-slate-800"
      />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onCopy}
          className="rounded-lg border border-blue-700 bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Copy
        </button>
        <button
          type="button"
          onClick={onNext}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Next
        </button>
        {copyStatus ? <span className="text-xs font-semibold text-slate-600">{copyStatus}</span> : null}
      </div>
    </section>
  )
}
