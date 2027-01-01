export interface DocumentFile {
  id: string
  name: string
  mimeType: string
  createdTime: string
}

export type DocumentOrder = 'name' | 'name desc' | 'createdTime' | 'createdTime desc'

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
