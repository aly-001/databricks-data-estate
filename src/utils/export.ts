import * as XLSX from 'xlsx'
import type { DataMap } from '../types/datamap'
import { clampConfidence, formatValue } from './datamap'

const toFileStem = (data: DataMap): string => {
  const safeEntity = data.entity.replace(/[^a-zA-Z0-9_-]/g, '_')
  const safeDate = data.generated_at.replace(/[^0-9-]/g, '_')
  return `${safeEntity}_${safeDate}`
}

const downloadTextFile = (filename: string, content: string, mimeType: string): void => {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

const csvEscape = (value: string): string => {
  if (value.includes('"')) return `"${value.replaceAll('"', '""')}"`
  if (value.includes(',') || value.includes('\n')) return `"${value}"`
  return value
}

export const downloadCsv = (data: DataMap, columns: string[]): void => {
  const headers = ['row_id', 'row_label']
  columns.forEach((column) => {
    headers.push(`${column}__value`, `${column}__confidence`, `${column}__sources`)
  })

  const lines = [headers.map(csvEscape).join(',')]

  data.rows.forEach((row) => {
    const values: string[] = [row.id, row.row_label]

    columns.forEach((column) => {
      const cell = row.cells[column]
      if (!cell) {
        values.push('', '', '')
        return
      }

      const sources = cell.evidence ? JSON.stringify(cell.evidence) : ''
      values.push(formatValue(cell.value), String(clampConfidence(cell.confidence)), sources)
    })

    lines.push(values.map(csvEscape).join(','))
  })

  downloadTextFile(`${toFileStem(data)}.csv`, lines.join('\n'), 'text/csv;charset=utf-8')
}

export const downloadXlsx = (data: DataMap, columns: string[]): void => {
  const workbook = XLSX.utils.book_new()

  const valueHeader = ['row_id', 'row_label', ...columns]
  const valueRows = data.rows.map((row) => [
    row.id,
    row.row_label,
    ...columns.map((column) => formatValue(row.cells[column]?.value)),
  ])
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([valueHeader, ...valueRows]), 'Values')

  const confidenceHeader = ['row_id', 'row_label', ...columns]
  const confidenceRows = data.rows.map((row) => [
    row.id,
    row.row_label,
    ...columns.map((column) => clampConfidence(row.cells[column]?.confidence ?? 0)),
  ])
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([confidenceHeader, ...confidenceRows]), 'Confidence')

  const evidenceHeader = ['row_id', 'row_label', 'field', 'evidence_index', 'title', 'url', 'note']
  const evidenceRows = data.rows.flatMap((row) =>
    columns.flatMap((column) => {
      const evidence = row.cells[column]?.evidence ?? []
      return evidence.map((item, index) => [row.id, row.row_label, column, index + 1, item.title, item.url, item.note ?? ''])
    }),
  )
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet([evidenceHeader, ...evidenceRows]), 'Evidence')

  XLSX.writeFile(workbook, `${toFileStem(data)}.xlsx`)
}
