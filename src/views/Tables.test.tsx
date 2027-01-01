import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ACTIVE_TABLES_FOLDER, file, jsonResponse, renderAt, requestedUrls, stubDrive } from '../test/drive'

describe('Tables page', () => {
  it('asks Google Drive for the active tables only', async () => {
    const fetchMock = stubDrive()
    renderAt('/tables')
    await screen.findByText('No league tables are currently available.')

    expect(requestedUrls(fetchMock).map((url) => url.searchParams.get('q'))).toEqual([
      `'${ACTIVE_TABLES_FOLDER}' in parents and mimeType='application/pdf' and trashed=false`,
    ])
  })

  it('shows a spinner while loading', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
    renderAt('/tables')
    expect(screen.getByRole('status')).toHaveTextContent('Loading tables...')
  })

  it('lists tables with clean names, dates and links, and links to past seasons', async () => {
    stubDrive({ [ACTIVE_TABLES_FOLDER]: [file('t1', '2026 Summer - Division 1.pdf')] })
    renderAt('/tables')

    expect(await screen.findByText('2026 Summer - Division 1')).toBeInTheDocument()
    expect(screen.getByText('Updated 03/09/2026')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Open PDF/ })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/t1/view',
    )
    expect(screen.getByRole('link', { name: 'View past seasons' })).toHaveAttribute('href', '/archive')
  })

  it('shows an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({}, 500)))
    renderAt('/tables')

    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load tablesGoogle Drive API returned 500')
  })
})
