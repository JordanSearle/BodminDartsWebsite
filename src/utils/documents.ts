import groupBy from 'lodash/groupBy'
import type { DocumentFile } from '../services/documents'

const SEPARATOR = ' - '
const NO_SEASON = 'Other'

/** "Week 1.pdf" -> "Week 1" */
export const getDisplayName = (file: DocumentFile) => file.name.replace(/\.pdf$/i, '')

/** ISO date -> "31/12/2026" */
export const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB')

/** "2026 Summer - Division 1.pdf" -> season "2026 Summer", name "Division 1" */
export const parseTableName = (file: DocumentFile): { season?: string; name: string } => {
  const [season, ...rest] = getDisplayName(file).split(SEPARATOR)

  return rest.length > 0 ? { season, name: rest.join(SEPARATOR) } : { name: season }
}

export type Season = [name: string, files: DocumentFile[]]

/** Groups tables by season, newest first. Files without a season go last, under "Other". */
export const groupBySeason = (files: DocumentFile[]): Season[] =>
  Object.entries(groupBy(files, (file) => parseTableName(file).season ?? NO_SEASON)).sort(([a], [b]) => {
    if (a === NO_SEASON) return 1
    if (b === NO_SEASON) return -1
    return b.localeCompare(a)
  })
