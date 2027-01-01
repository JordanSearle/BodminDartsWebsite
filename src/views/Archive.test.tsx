import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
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
  afterEach(() => {
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
  })

  it('shows the ten newest seasons first, with only the newest open', async () => {
    const fetchMock = stubDrive({ [ARCHIVED_TABLES_FOLDER]: manyFiles })
    renderAt('/archive')
    await screen.findByText('2026 Summer')

    expect(seasonNames()).toEqual(YEARS.slice(0, 10).map((year) => `${year} Summer`))
    expect(openSeasons()).toEqual([seasons()[0]])
    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Previous' })).not.toBeInTheDocument()

    const newest = within(seasons()[0])
    expect(newest.getByText('4 tables')).toBeInTheDocument()
    expect(newest.getByText('Division 4').closest('a')).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/2026-4/view',
    )
    expect(screen.queryByText(/Updated|Added/)).not.toBeInTheDocument()
    expect(requestedUrls(fetchMock)).toHaveLength(1)
  })

  it('moves between pages without asking Drive again', async () => {
    const scrolledTo: string[] = []
    Element.prototype.scrollIntoView = function () {
      scrolledTo.push(this.id)
    }
    const fetchMock = stubDrive({ [ARCHIVED_TABLES_FOLDER]: manyFiles })
    renderAt('/archive')

    await userEvent.click(await screen.findByRole('link', { name: 'Next' }))
    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument()
    expect(seasonNames()).toEqual(YEARS.slice(10, 20).map((year) => `${year} Summer`))
    expect(openSeasons()).toEqual([seasons()[0]])
    expect(scrolledTo).toEqual(['seasons'])

    await userEvent.click(screen.getByRole('link', { name: 'Previous' }))
    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('opens at the page in the URL', async () => {
    stubDrive({ [ARCHIVED_TABLES_FOLDER]: manyFiles })
    renderAt('/archive?page=3')

    expect(await screen.findByText('Page 3 of 3')).toBeInTheDocument()
    expect(seasonNames()).toEqual(YEARS.slice(20).map((year) => `${year} Summer`))
    expect(screen.queryByRole('link', { name: 'Next' })).not.toBeInTheDocument()
  })

  it('has no page links when everything fits on one page', async () => {
    stubDrive({ [ARCHIVED_TABLES_FOLDER]: manyFiles.slice(0, 40) })
    renderAt('/archive')

    await screen.findByText('2026 Summer')
    expect(seasons()).toHaveLength(10)
    expect(screen.queryByText(/Page 1/)).not.toBeInTheDocument()
  })

  it('shows an error', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({}, 500)))
    renderAt('/archive')

    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load past seasons')
  })
})
