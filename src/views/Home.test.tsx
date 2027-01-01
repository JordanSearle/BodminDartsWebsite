import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  ACTIVE_TABLES_FOLDER,
  ARCHIVED_TABLES_FOLDER,
  RESULTS_FOLDER,
  file,
  jsonResponse,
  renderAt,
  requestedUrls,
  stubDrive,
} from '../test/drive'

const folders = {
  [ACTIVE_TABLES_FOLDER]: [file('t', '2026 Summer - Division 1.pdf')],
  [RESULTS_FOLDER]: [file('r', 'Division 1 - Fixtures.pdf')],
  [ARCHIVED_TABLES_FOLDER]: [file('old', '2020 Summer - Division 9.pdf')],
}

describe('Home page', () => {
  afterEach(() => {
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
  })

  it('shows current tables and results, but not past seasons', async () => {
    const fetchMock = stubDrive(folders)
    renderAt('/')

    expect(await screen.findByRole('link', { name: /Division 1.*2026 Summer.*View table/ })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/t/view',
    )
    expect(await screen.findByRole('link', { name: /Division 1 - Fixtures.*Open PDF/ })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/r/view',
    )
    expect(screen.queryByText(/Division 9/)).not.toBeInTheDocument()
    expect(requestedUrls(fetchMock).some((url) => url.href.includes(ARCHIVED_TABLES_FOLDER))).toBe(false)
  })

  it('still shows results when the tables fail to load', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) =>
      url.includes(ACTIVE_TABLES_FOLDER) ? jsonResponse({}, 500) : jsonResponse({ files: folders[RESULTS_FOLDER] }),
    ))
    renderAt('/')

    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load tables')
    expect(await screen.findByText('Division 1 - Fixtures')).toBeInTheDocument()
  })

  it('takes "View rules" to the rules on the About page', async () => {
    stubDrive(folders)
    const scrolledTo: string[] = []
    Element.prototype.scrollIntoView = function () {
      scrolledTo.push(this.id)
    }
    renderAt('/')
    await userEvent.click(screen.getByRole('link', { name: 'View rules' }))

    expect(screen.getByRole('heading', { level: 1, name: 'About the League' })).toBeInTheDocument()
    expect(scrolledTo).toEqual(['rules'])
  })
})
