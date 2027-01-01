import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { RESULTS_FOLDER, file, jsonResponse, renderAt, requestedUrls, stubDrive } from '../test/drive'

describe('Results page', () => {
  it('asks Google Drive for the PDFs in the results folder, by name', async () => {
    const fetchMock = stubDrive()
    renderAt('/results')
    await screen.findByText('No results are currently available.')

    const urls = requestedUrls(fetchMock)
    expect(urls).toHaveLength(1)
    expect(urls[0].origin + urls[0].pathname).toBe('https://www.googleapis.com/drive/v3/files')
    expect(Object.fromEntries(urls[0].searchParams)).toEqual({
      q: `'${RESULTS_FOLDER}' in parents and mimeType='application/pdf' and trashed=false`,
      orderBy: 'name',
      pageSize: '1000',
      fields: 'nextPageToken,files(id,name,mimeType,modifiedTime)',
      key: 'test-key',
    })
  })

  it('shows a spinner while loading', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
    renderAt('/results')
    expect(screen.getByRole('status')).toHaveTextContent('Loading results...')
  })

  it('lists files in the order returned, with clean names, UK dates and Drive links', async () => {
    stubDrive({
      [RESULTS_FOLDER]: [
        file('b', 'Week 2.PDF', '2026-09-10T12:00:00.000Z'),
        file('a', 'Week 1.pdf', '2026-09-03T12:00:00.000Z'),
      ],
    })
    renderAt('/results')

    const names = await screen.findAllByText(/^Week \d$/)
    expect(names.map((el) => el.textContent)).toEqual(['Week 2', 'Week 1'])
    expect(screen.getByText('Updated 10/09/2026')).toBeInTheDocument()

    const links = screen.getAllByRole('link', { name: /Open PDF/ })
    expect(links.map((el) => el.getAttribute('href'))).toEqual([
      'https://drive.google.com/file/d/b/view',
      'https://drive.google.com/file/d/a/view',
    ])
    expect(links[0]).toHaveAttribute('target', '_blank')
  })

  it.each([
    ['a failed response', async () => jsonResponse({}, 403), 'Google Drive API returned 403'],
    ['a network failure', async () => { throw new Error('Network down') }, 'Network down'],
    ['a rejection that is not an Error', () => Promise.reject('nope'), 'Failed to fetch latest file'],
  ])('shows an error for %s, without retrying', async (_, fetchImpl, message) => {
    const fetchMock = vi.fn(fetchImpl)
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/results')

    expect(await screen.findByText('Unable to load results')).toBeInTheDocument()
    expect(screen.getByText(message)).toBeInTheDocument()
    expect(screen.queryByText('No results are currently available.')).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
