import { describe, expect, it, vi } from 'vitest'
import { file, jsonResponse, requestedUrls, stubDrive } from '../../test/drive'
import { createGoogleDriveSource } from './googleDrive'

const source = createGoogleDriveSource({ apiKey: 'my-key' })
const query = { folderId: 'folder', mimeType: 'image/png', orderBy: 'modifiedTime desc' } as const

describe('createGoogleDriveSource', () => {
  it('builds the request from the query and key', async () => {
    const fetchMock = stubDrive({ folder: [file('a', 'A.png')] })

    expect(await source.list(query)).toEqual([file('a', 'A.png')])
    expect(Object.fromEntries(requestedUrls(fetchMock)[0].searchParams)).toEqual({
      q: "'folder' in parents and mimeType='image/png' and trashed=false",
      orderBy: 'modifiedTime desc',
      pageSize: '1000',
      fields: 'nextPageToken,files(id,name,mimeType,modifiedTime)',
      key: 'my-key',
    })
  })

  it('returns an empty list when Drive sends no files', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({})))
    expect(await source.list(query)).toEqual([])
  })

  it('follows every page of a long list, in order', async () => {
    const pages: Record<string, unknown> = {
      first: { files: [file('a', 'A.png')], nextPageToken: 'two' },
      two: { files: [file('b', 'B.png')], nextPageToken: 'three' },
      three: { files: [file('c', 'C.png')] },
    }
    const fetchMock = vi.fn(async (url: string) =>
      jsonResponse(pages[new URL(url).searchParams.get('pageToken') ?? 'first']),
    )
    vi.stubGlobal('fetch', fetchMock)

    expect((await source.list(query)).map(({ id }) => id)).toEqual(['a', 'b', 'c'])
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  it('rejects, rather than returning part of the list, when a later page fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) =>
      url.includes('pageToken')
        ? jsonResponse({}, 500)
        : jsonResponse({ files: [file('a', 'A.png')], nextPageToken: 'two' }),
    ))
    await expect(source.list(query)).rejects.toThrow('Google Drive API returned 500')
  })

  it('rejects on a failed response', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({}, 404)))
    await expect(source.list(query)).rejects.toThrow('Google Drive API returned 404')
  })

  it('links to the Drive viewer', () => {
    expect(source.getViewUrl(file('abc', 'A.pdf'))).toBe('https://drive.google.com/file/d/abc/view')
  })
})
