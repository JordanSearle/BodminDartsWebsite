import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import App from '../App'

export const RESULTS_FOLDER = '1ib7FP8F__XjtehFZy0kZtEkZPP7R4Jgz'
export const ACTIVE_TABLES_FOLDER = '150ZOirU5r3m7R6k8Zju_hKk1QXhttOtD'
export const ARCHIVED_TABLES_FOLDER = '1s4W3UfLYECDvHw0MdarhxZJYDpJbXTfj'

export const file = (id: string, name: string, modifiedTime = '2026-09-03T12:00:00.000Z') => ({
  id,
  name,
  mimeType: 'application/pdf',
  modifiedTime,
})

type DriveFile = ReturnType<typeof file>

export const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status })

/** Replaces fetch with a fake Google Drive holding the given files, keyed by folder ID. */
export function stubDrive(folders: Record<string, DriveFile[]> = {}) {
  const fetchMock = vi.fn(async (url: string) => {
    const query = new URL(url).searchParams.get('q') ?? ''
    const folderId = Object.keys(folders).find((id) => query.includes(`'${id}'`))
    return jsonResponse({ files: folderId ? folders[folderId] : [] })
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

export const requestedUrls = (fetchMock: { mock: { calls: unknown[][] } }) =>
  fetchMock.mock.calls.map(([url]) => new URL(String(url)))

export const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
