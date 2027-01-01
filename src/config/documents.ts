import type { DocumentQuery } from '../services/documents/types'

const PDF = 'application/pdf'

/** Every document folder the site reads from. Add new folders here. */
export const documentFolders = {
  results: {
    folderId: '1ib7FP8F__XjtehFZy0kZtEkZPP7R4Jgz',
    mimeType: PDF,
    orderBy: 'name',
  },
  activeTables: {
    folderId: '150ZOirU5r3m7R6k8Zju_hKk1QXhttOtD',
    mimeType: PDF,
    orderBy: 'name',
  },
  archivedTables: {
    folderId: '1s4W3UfLYECDvHw0MdarhxZJYDpJbXTfj',
    mimeType: PDF,
    orderBy: 'name',
  },
} satisfies Record<string, DocumentQuery>
