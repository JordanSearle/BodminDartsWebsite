import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderAt, stubDrive } from './test/drive'

beforeEach(() => {
  stubDrive()
})

describe('App routes', () => {
  it.each([
    ['/', 'Welcome to the Bodmin Darts League', 'Home | Bodmin Darts League'],
    ['/results', 'Results and fixtures', 'Results | Bodmin Darts League'],
    ['/tables', 'League tables', 'Tables | Bodmin Darts League'],
    ['/archive', 'Past seasons', 'Archive | Bodmin Darts League'],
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

  it('has a menu link to every page and marks the current one', async () => {
    renderAt('/tables')
    const menu = within(screen.getByRole('navigation', { name: 'Main' }))

    expect(menu.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(menu.getByRole('link', { name: 'Results' })).toHaveAttribute('href', '/results')
    expect(menu.getByRole('link', { name: 'Archive' })).toHaveAttribute('href', '/archive')
    expect(menu.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about')
    expect(menu.getByRole('link', { current: 'page' })).toHaveTextContent('Tables')
    await screen.findByText('No league tables are currently available.')
  })

  it('credits the creator in the footer', () => {
    renderAt('/about')
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Website created by Jordan Searle')
  })

  it('goes to a new page at the top', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    renderAt('/about')
    await userEvent.click(screen.getByRole('link', { name: 'Archive' }))

    expect(await screen.findByText('No past seasons are currently available.')).toBeInTheDocument()
    expect(scrollTo).toHaveBeenCalledOnce()
    scrollTo.mockRestore()
  })
})
