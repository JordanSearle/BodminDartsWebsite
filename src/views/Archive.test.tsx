import { screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ARCHIVED_TABLES_FOLDER, file, jsonResponse, renderAt, requestedUrls, stubDrive } from '../test/drive'

const YEARS = Array.from({ length: 30 }, (_, i) => 2026 - i)

/** 30 seasons with 4 tables each */
const manyFiles = YEARS.flatMap((year) =>
  [1, 2, 3, 4].map((n) => file(`${year}-${n}`, `${year} Summer - Division ${n}.pdf`)),
)

const seasons = () => [...document.querySelectorAll('details')]
const seasonNames = () => seasons().map((el) => within(el).getByText(/Summer/).textContent)
const openSeasons = () => seasons().filter((el) => el.open)

describe('Archive page', () => {
  it('lists many seasons, newest first, with only the newest open', async () => {
    const fetchMock = stubDrive({ [ARCHIVED_TABLES_FOLDER]: manyFiles })
    renderAt('/archive')
    await screen.findByText('2026 Summer')

    expect(seasonNames()).toEqual(YEARS.map((year) => `${year} Summer`))
    expect(openSeasons()).toEqual([seasons()[0]])

    const newest = within(seasons()[0])
    expect(newest.getByText('4 tables')).toBeInTheDocument()
    expect(newest.getByText('Division 4').closest('a')).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/2026-4/view',
    )
    expect(screen.queryByText(/Updated|Added/)).not.toBeInTheDocument()
    expect(requestedUrls(fetchMock)).toHaveLength(1)
  })

  it('shows an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({}, 500)))
    renderAt('/archive')

    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load past seasons')
  })
})
