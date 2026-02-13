import type { DataMap } from '../types/datamap'
import { confidenceToCellColor, formatValue } from '../utils/datamap'

type DisplayTabProps = {
  data: DataMap | null
  columns: string[]
  onDownloadCsv: () => void
  onDownloadXlsx: () => void
}

export function DisplayTab({ data, columns, onDownloadCsv, onDownloadXlsx }: DisplayTabProps) {
  if (!data) {
    return (
      <section className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm font-medium text-slate-600 shadow-sm">
        Parse valid JSON in the JSON Input tab to view and export data.
      </section>
    )
  }

  return (
    <>
      <section className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-700">
          <div>
            <span className="font-semibold text-slate-900">Entity:</span> {data.entity}
          </div>
          <div>
            <span className="font-semibold text-slate-900">Generated:</span> {data.generated_at}
          </div>
          <div>
            <span className="font-semibold text-slate-900">Rows:</span> {data.rows.length}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onDownloadCsv}
            className="rounded-lg border border-blue-700 bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Download .csv
          </button>
          <button
            type="button"
            onClick={onDownloadXlsx}
            className="rounded-lg border border-blue-700 bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Download .xlsx
          </button>
        </div>
      </section>

      <section className="mt-3 h-[calc(100vh-13rem)] overflow-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-max min-w-full table-fixed border-collapse">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="sticky top-0 z-[1] w-[26ch] min-w-[26ch] max-w-[26ch] border border-slate-200 bg-slate-100 px-2 py-2 text-left text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => {
                  const cell = row.cells[column]

                  if (!cell) {
                    return (
                      <td key={`${row.id}-${column}`} className="w-[26ch] min-w-[26ch] max-w-[26ch] border border-slate-200 px-2 py-2 text-xs italic text-slate-500">
                        N/A
                      </td>
                    )
                  }

                  return (
                    <td
                      key={`${row.id}-${column}`}
                      style={{ backgroundColor: confidenceToCellColor(cell.confidence) }}
                      className="w-[26ch] min-w-[26ch] max-w-[26ch] border border-slate-200 px-2 py-2 align-top text-xs text-slate-900"
                    >
                      <div className="whitespace-normal break-words leading-5">{formatValue(cell.value)}</div>

                      {cell.evidence && cell.evidence.length > 0 ? (
                        <details className="mt-2">
                          <summary className="cursor-pointer font-semibold text-blue-700">Sources ({cell.evidence.length})</summary>
                          <ul className="mt-1 list-disc pl-4">
                            {cell.evidence.map((item, index) => (
                              <li key={`${item.url}-${index}`} className="mb-1">
                                <a href={item.url} target="_blank" rel="noreferrer" className="font-medium text-blue-800 underline">
                                  {item.title}
                                </a>
                                {item.note ? <p className="mt-1 text-slate-700">{item.note}</p> : null}
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : null}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
