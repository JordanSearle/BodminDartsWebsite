import { screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderAt, stubDrive } from './test/drive'

beforeEach(() => {
  stubDrive()
})

describe('App routes', () => {
  it.each([
    ['/', /welcome to the\s*bodmin darts league/i, 'Home | Bodmin Darts League'],
    ['/results', 'Results', 'Results | Bodmin Darts League'],
    ['/tables', 'League Tables', 'Tables | Bodmin Darts League'],
    ['/about', 'About the League', 'About | Bodmin Darts League'],
    ['/404', 'Page not found', 'Not Found | Bodmin Darts League'],
    ['/no-such-page', 'Page not found', 'Not Found | Bodmin Darts League'],
  ])('renders %s with its heading and title', async (path, heading, title) => {
    renderAt(path)

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    await waitFor(() => expect(document.title).toBe(title))
    // Let the document pages finish loading before the test ends
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument())
  })

  it('links from the home page to tables, results and rules', () => {
    renderAt('/')

    expect(screen.getByRole('button', { name: 'View League Tables' })).toHaveAttribute('href', '/tables')
    expect(screen.getAllByRole('button', { name: 'View Results' })[0]).toHaveAttribute('href', '/results')
    expect(screen.getByRole('button', { name: 'View Rules' })).toHaveAttribute('href', '/about')
  })
})
