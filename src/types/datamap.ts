export type Evidence = {
  title: string
  url: string
  note?: string
}

export type Cell = {
  value: unknown
  confidence: number
  evidence?: Evidence[]
}

export type DataRow = {
  id: string
  row_label: string
  cells: Record<string, Cell>
}

export type DataMap = {
  entity: string
  generated_at: string
  rows: DataRow[]
}

export type TabKey = 'prompt' | 'input' | 'display'
