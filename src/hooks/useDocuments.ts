import { useEffect, useState } from 'react'
import { documentSource } from '../services/documents'
import type { DocumentFile, DocumentQuery } from '../services/documents'
import type { QueryState } from '../types/query-state'

const LOADING: QueryState<DocumentFile[]> = { data: [], loading: true, error: null }

/**
 * Lists the documents in a folder. Pass an entry from `documentFolders`, or
 * another object that keeps its identity between renders.
 */
export function useDocuments(query: DocumentQuery): QueryState<DocumentFile[]> {
  const [result, setResult] = useState({ query, state: LOADING })

  useEffect(() => {
    let isCurrent = true

    const finish = (state: QueryState<DocumentFile[]>) => {
      if (isCurrent) setResult({ query, state })
    }

    documentSource.list(query).then(
      (data) => finish({ data, loading: false, error: null }),
      (error: unknown) => finish({
        data: [],
        loading: false,
        error: error instanceof Error ? error : new Error('Failed to fetch latest file'),
      }),
    )

    return () => {
      isCurrent = false
    }
  }, [query])

  // Until the new folder has loaded, don't show the previous folder's files
  return result.query === query ? result.state : LOADING
}
