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

/** Groups tables by season, newest first. Files without a season go last, under "Other". */
export const groupBySeason = (files: DocumentFile[]): [season: string, files: DocumentFile[]][] =>
  Object.entries(groupBy(files, (file) => parseTableName(file).season ?? NO_SEASON)).sort(([a], [b]) => {
    if (a === NO_SEASON) return 1
    if (b === NO_SEASON) return -1
    return b.localeCompare(a)
  })

/** A single digit has to match a whole number, so "division 2" doesn't also find every year with a 2 in it. */
const containsWord = (name: string, word: string) =>
  /^\d$/.test(word) ? name.split(/\D+/).includes(word) : name.includes(word)

/** Files whose name contains every word searched for, in any order and ignoring case. */
export const searchFiles = (files: DocumentFile[], search: string) => {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)

  return files.filter((file) => {
    const name = getDisplayName(file).toLowerCase()
    return words.every((word) => containsWord(name, word))
  })
}
