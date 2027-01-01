import { screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ARCHIVED_TABLES_FOLDER, file, jsonResponse, renderAt, requestedUrls, stubDrive } from '../test/drive'

describe('Archive page', () => {
  it('groups past tables by season, newest first, without dates', async () => {
    const fetchMock = stubDrive({
      [ARCHIVED_TABLES_FOLDER]: [
        file('a', '2025 Summer - Division 1.pdf'),
        file('b', '2025 Summer - Division 2.pdf'),
        file('c', '2026 Summer - Division 1.pdf'),
      ],
    })
    renderAt('/archive')

    const older = within(await screen.findByRole('region', { name: '2025 Summer' }))
    expect(older.getAllByRole('link').map((el) => el.getAttribute('href'))).toEqual([
      'https://drive.google.com/file/d/a/view',
      'https://drive.google.com/file/d/b/view',
    ])
    expect(older.getByText('Division 2')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 }).map((el) => el.textContent)).toEqual([
      '2026 Summer',
      '2025 Summer',
    ])
    expect(screen.queryByText(/Updated|Added/)).not.toBeInTheDocument()
    expect(requestedUrls(fetchMock)).toHaveLength(1)
  })

  it('shows an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({}, 500)))
    renderAt('/archive')
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load past seasons')
  })
})
