import type { DocumentFile, DocumentSource } from './types'

const FILES_URL = 'https://www.googleapis.com/drive/v3/files'

/** The most files Drive will return in one response */
const PAGE_SIZE = '1000'

interface FilesResponse {
  files?: DocumentFile[]
  nextPageToken?: string
}

export function createGoogleDriveSource({ apiKey }: { apiKey: string }): DocumentSource {
  return {
    async list({ folderId, mimeType, orderBy }) {
      const params = new URLSearchParams({
        q: `'${folderId}' in parents and mimeType='${mimeType}' and trashed=false`,
        orderBy,
        pageSize: PAGE_SIZE,
        fields: 'nextPageToken,files(id,name,mimeType,modifiedTime)',
        key: apiKey,
      })
      const files: DocumentFile[] = []
      let pageToken: string | undefined

      // Drive splits long lists into pages, so keep going until there are no more
      do {
        if (pageToken) params.set('pageToken', pageToken)

        const response = await fetch(`${FILES_URL}?${params}`)

        if (!response.ok) {
          throw new Error(`Google Drive API returned ${response.status}`)
        }

        const page: FilesResponse = await response.json()
        files.push(...(page.files ?? []))
        pageToken = page.nextPageToken
      } while (pageToken)

      return files
    },

    getViewUrl: ({ id }) => `https://drive.google.com/file/d/${id}/view`,
  }
}
