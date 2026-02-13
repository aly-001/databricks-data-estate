type JsonInputTabProps = {
  rawInput: string
  error: string | null
  onInputChange: (value: string) => void
  onValidate: () => void
  onNext: () => void
}

export function JsonInputTab({ rawInput, error, onInputChange, onValidate, onNext }: JsonInputTabProps) {
  return (
    <section className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <label htmlFor="json-input" className="mb-2 block text-sm font-semibold text-slate-800">
        JSON Input
      </label>
      <textarea
        id="json-input"
        value={rawInput}
        onChange={(event) => onInputChange(event.target.value)}
        placeholder="Paste JSON here..."
        spellCheck={false}
        className="min-h-[18rem] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs leading-5 text-slate-800"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onValidate}
          className="rounded-lg border border-blue-700 bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Validate JSON
        </button>
        <button
          type="button"
          onClick={onNext}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          Next
        </button>
      </div>

      {error ? <p className="mt-3 text-sm font-semibold text-red-700">{error}</p> : null}
    </section>
  )
}
