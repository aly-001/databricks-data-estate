import type { Cell, DataMap, DataRow, Evidence } from '../types/datamap'

export const formatValue = (value: unknown): string => {
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (value === null || value === undefined) return 'N/A'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

export const clampConfidence = (value: number): number => {
  if (Number.isNaN(value)) return 0
  return Math.max(0, Math.min(1, value))
}

export const confidenceToCellColor = (confidence: number): string => {
  const c = clampConfidence(confidence)
  const hue = c * 120
  return `hsl(${hue}deg 62% 92%)`
}

export const collectColumns = (data: DataMap | null): string[] => {
  if (!data) return []

  const keys = new Set<string>()
  data.rows.forEach((row) => {
    Object.keys(row.cells).forEach((key) => keys.add(key))
  })

  return Array.from(keys)
}

export const isDataMap = (input: unknown): input is DataMap => {
  if (!input || typeof input !== 'object') return false

  const candidate = input as Partial<DataMap>
  if (typeof candidate.entity !== 'string') return false
  if (typeof candidate.generated_at !== 'string') return false
  if (!Array.isArray(candidate.rows)) return false

  return candidate.rows.every((row) => {
    if (!row || typeof row !== 'object') return false

    const typedRow = row as Partial<DataRow>
    if (typeof typedRow.id !== 'string') return false
    if (typeof typedRow.row_label !== 'string') return false
    if (!typedRow.cells || typeof typedRow.cells !== 'object') return false

    return Object.values(typedRow.cells).every((cell) => {
      if (!cell || typeof cell !== 'object') return false

      const typedCell = cell as Partial<Cell>
      if (typeof typedCell.confidence !== 'number') return false
      if (!('value' in typedCell)) return false
      if (typedCell.evidence && !Array.isArray(typedCell.evidence)) return false

      return (
        !typedCell.evidence ||
        typedCell.evidence.every((item) => {
          if (!item || typeof item !== 'object') return false

          const evidence = item as Partial<Evidence>
          return typeof evidence.title === 'string' && typeof evidence.url === 'string'
        })
      )
    })
  })
}
