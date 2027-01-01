import { describe, expect, it } from 'vitest'
import { paginate } from './paginate'

const items = ['a', 'b', 'c', 'd', 'e']

describe('paginate', () => {
  it.each([
    [1, 1, ['a', 'b']],
    [3, 3, ['e']],
    [99, 3, ['e']],
    [0, 1, ['a', 'b']],
    [-2, 1, ['a', 'b']],
    [2.7, 2, ['c', 'd']],
    [NaN, 1, ['a', 'b']],
  ])('asked for page %s, gives page %s', (requested, page, expected) => {
    expect(paginate(items, requested, 2)).toEqual({ page, pageCount: 3, items: expected })
  })

  it('has one page when there are no items', () => {
    expect(paginate([], 1, 2)).toEqual({ page: 1, pageCount: 1, items: [] })
  })
})
