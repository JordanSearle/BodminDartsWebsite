import { describe, expect, it, vi } from 'vitest'
import { file, jsonResponse, requestedUrls, stubDrive } from '../../test/drive'
import { createGoogleDriveSource } from './googleDrive'

const source = createGoogleDriveSource({ apiKey: 'my-key' })
const query = { folderId: 'folder', mimeType: 'image/png', orderBy: 'createdTime desc' } as const

describe('createGoogleDriveSource', () => {
  it('builds the request from the query and key', async () => {
    const fetchMock = stubDrive({ folder: [file('a', 'A.png')] })

    expect(await source.list(query)).toEqual([file('a', 'A.png')])
    expect(Object.fromEntries(requestedUrls(fetchMock)[0].searchParams)).toEqual({
      q: "'folder' in parents and mimeType='image/png' and trashed=false",
      orderBy: 'createdTime desc',
      fields: 'files(id,name,mimeType,createdTime)',
      key: 'my-key',
    })
  })

  it('returns an empty list when Drive sends no files', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({})))
    expect(await source.list(query)).toEqual([])
  })

  it('rejects on a failed response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({}, 404)))
    await expect(source.list(query)).rejects.toThrow('Google Drive API returned 404')
  })

  it('links to the Drive viewer', () => {
    expect(source.getViewUrl(file('abc', 'A.pdf'))).toBe('https://drive.google.com/file/d/abc/view')
  })
})
