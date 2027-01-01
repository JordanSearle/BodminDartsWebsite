export interface DocumentFile {
  id: string
  name: string
  mimeType: string
  modifiedTime: string
}

export type DocumentOrder = 'name' | 'name desc' | 'modifiedTime' | 'modifiedTime desc'

export interface DocumentQuery {
  folderId: string
  mimeType: string
  orderBy: DocumentOrder
}

/** Anywhere the site can list documents from. */
export interface DocumentSource {
  list(query: DocumentQuery): Promise<DocumentFile[]>
  getViewUrl(file: DocumentFile): string
}
