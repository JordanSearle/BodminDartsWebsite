import type { DocumentFile, DocumentSource } from './types'

const FILES_URL = 'https://www.googleapis.com/drive/v3/files'

export function createGoogleDriveSource({ apiKey }: { apiKey: string }): DocumentSource {
  return {
    async list({ folderId, mimeType, orderBy }) {
      const params = new URLSearchParams({
        q: `'${folderId}' in parents and mimeType='${mimeType}' and trashed=false`,
        orderBy,
        fields: 'files(id,name,mimeType,createdTime)',
        key: apiKey,
      })

      const response = await fetch(`${FILES_URL}?${params}`)

      if (!response.ok) {
        throw new Error(`Google Drive API returned ${response.status}`)
      }

      const result: { files?: DocumentFile[] } = await response.json()

      return result.files ?? []
    },

    getViewUrl: ({ id }) => `https://drive.google.com/file/d/${id}/view`,
  }
}
