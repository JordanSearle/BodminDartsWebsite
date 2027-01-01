import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderAt } from '../test/drive'

describe('About page', () => {
  it('shows the committee, bank details and rules', () => {
    renderAt('/about')

    expect(screen.getByText('Pete Stocker')).toBeInTheDocument()
    expect(screen.getByText('President')).toBeInTheDocument()
    expect(screen.getByText('Tiffany Sweet')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Email Jordan Searle' })).toHaveAttribute(
      'href',
      'mailto:jordansearle@msn.com',
    )
    expect(screen.getByText('30-98-98')).toBeInTheDocument()
    expect(screen.getByTitle('League Rules')).toHaveAttribute(
      'src',
      'https://docs.google.com/file/d/1nKDIlBm6-yMW8e7ZUvD8Oe57poyu8YgD/preview',
    )
  })
})
