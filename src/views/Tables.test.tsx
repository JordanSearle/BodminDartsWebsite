import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import {
  ACTIVE_TABLES_FOLDER,
  ARCHIVED_TABLES_FOLDER,
  file,
  jsonResponse,
  renderAt,
  requestedUrls,
  stubDrive,
} from '../test/drive'

const EMPTY = 'No league tables are currently available.'

describe('Tables page', () => {
  it('asks Google Drive for the active and archived folders', async () => {
    const fetchMock = stubDrive()
    renderAt('/tables')
    await screen.findByText(EMPTY)

    const queries = requestedUrls(fetchMock).map((url) => url.searchParams.get('q'))
    expect(queries).toEqual([
      `'${ACTIVE_TABLES_FOLDER}' in parents and mimeType='application/pdf' and trashed=false`,
      `'${ARCHIVED_TABLES_FOLDER}' in parents and mimeType='application/pdf' and trashed=false`,
    ])
  })

  it('shows a spinner while loading', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
    renderAt('/tables')
    expect(screen.getByRole('status')).toHaveTextContent('Loading tables...')
  })

  it('lists active tables with clean names, dates and links, and no archive when it is empty', async () => {
    stubDrive({ [ACTIVE_TABLES_FOLDER]: [file('t1', 'division one.pdf')] })
    renderAt('/tables')

    expect(await screen.findByText('division one')).toBeInTheDocument()
    expect(screen.getByText('Updated 03/09/2026')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Table' })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/t1/view',
    )
    expect(screen.queryByRole('button', { name: 'Archive' })).not.toBeInTheDocument()
  })

  it('groups archived tables by season, without an updated date', async () => {
    stubDrive({
      [ARCHIVED_TABLES_FOLDER]: [
        file('a', '2024 - Division One.pdf'),
        file('b', '2025 - Division One.pdf'),
        file('c', '2024 - Division Two.pdf'),
      ],
    })
    const { container } = renderAt('/tables')
    await screen.findByRole('button', { name: 'Archive' })

    const groups = [...container.querySelectorAll<HTMLElement>('.accordion-body .list-group')]
    const namesIn = (group: HTMLElement) =>
      within(group).getAllByText(/^\d{4} - /).map((el) => el.textContent)
    expect(groups.map(namesIn)).toEqual([
      ['2024 - Division One', '2024 - Division Two'],
      ['2025 - Division One'],
    ])
    expect(screen.queryByText(/Updated/)).not.toBeInTheDocument()
  })

  it('has the archive open at first and lets it be closed', async () => {
    stubDrive({ [ARCHIVED_TABLES_FOLDER]: [file('a', '2024 - Division One.pdf')] })
    renderAt('/tables')

    const toggle = await screen.findByRole('button', { name: 'Archive' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('shows an error if either folder fails, and still lists active tables', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) =>
      url.includes(ARCHIVED_TABLES_FOLDER)
        ? jsonResponse({}, 500)
        : jsonResponse({ files: [file('t1', 'Division One.pdf')] }),
    ))
    renderAt('/tables')

    expect(await screen.findByText('Unable to load tables')).toBeInTheDocument()
    expect(screen.getByText('Google Drive API returned 500')).toBeInTheDocument()
    expect(screen.getByText('Division One')).toBeInTheDocument()
  })
})
