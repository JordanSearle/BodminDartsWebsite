import { createGoogleDriveSource } from './googleDrive'
import type { DocumentSource } from './types'

/** The source used across the site. Swap this to read documents from elsewhere. */
export const documentSource: DocumentSource = createGoogleDriveSource({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
})

export type { DocumentFile, DocumentQuery, DocumentSource } from './types'
