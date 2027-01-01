import groupBy from 'lodash/groupBy'
import type { DocumentFile } from '../services/documents'

/** "Week 1.pdf" -> "Week 1" */
export const getDisplayName = (file: DocumentFile) => file.name.replace(/\.pdf$/i, '')

/** ISO date -> "31/12/2026" */
export const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB')

/** Groups files named "<season> - <table>.pdf" by season. */
export const groupBySeason = (files: DocumentFile[]) =>
  groupBy(files, (file) => file.name.split(' - ')[0])
