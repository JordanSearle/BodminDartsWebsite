import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { documentSource } from '../services/documents'
import type { DocumentFile, DocumentQuery } from '../services/documents'
import { file } from '../test/drive'
import { useDocuments } from './useDocuments'

const first: DocumentQuery = { folderId: 'one', mimeType: 'application/pdf', orderBy: 'name' }
const second: DocumentQuery = { ...first, folderId: 'two' }

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useDocuments', () => {
  it('goes from loading to the listed files', async () => {
    const files = [file('a', 'A.pdf')]
    const list = vi.spyOn(documentSource, 'list').mockResolvedValue(files)
    const { result } = renderHook(() => useDocuments(first))

    expect(result.current).toEqual({ data: [], loading: true, error: null })
    await waitFor(() => expect(result.current).toEqual({ data: files, loading: false, error: null }))
    expect(list).toHaveBeenCalledExactlyOnceWith(first)
  })

  it('reports errors', async () => {
    const error = new Error('Broken')
    vi.spyOn(documentSource, 'list').mockRejectedValue(error)
    const { result } = renderHook(() => useDocuments(first))

    await waitFor(() => expect(result.current).toEqual({ data: [], loading: false, error }))
  })

  it('ignores a slow reply for a folder that is no longer shown', async () => {
    const replies: Record<string, (files: DocumentFile[]) => void> = {}
    vi.spyOn(documentSource, 'list').mockImplementation(
      ({ folderId }) => new Promise((resolve) => { replies[folderId] = resolve }),
    )
    const { result, rerender } = renderHook(({ query }) => useDocuments(query), {
      initialProps: { query: first },
    })
    rerender({ query: second })

    replies.two([file('new', 'New.pdf')])
    await waitFor(() => expect(result.current.data).toEqual([file('new', 'New.pdf')]))
    replies.one([file('old', 'Old.pdf')])
    await Promise.resolve()
    expect(result.current.data).toEqual([file('new', 'New.pdf')])
  })
})
