import { describe, expect, it } from 'vitest'
import { file } from '../test/drive'
import { formatDate, getDisplayName, groupBySeason, parseTableName, searchFiles } from './documents'

describe('getDisplayName', () => {
  it.each([
    ['Week 1.pdf', 'Week 1'],
    ['Week 1.PDF', 'Week 1'],
    ['Week 1', 'Week 1'],
    ['notes.pdf copy.pdf', 'notes.pdf copy'],
  ])('turns %s into %s', (name, expected) => {
    expect(getDisplayName(file('a', name))).toBe(expected)
  })
})

describe('formatDate', () => {
  it('uses UK day/month order', () => {
    expect(formatDate('2026-02-01T12:00:00.000Z')).toBe('01/02/2026')
  })
})

describe('parseTableName', () => {
  it.each([
    ['2026 Summer - Division 1.pdf', { season: '2026 Summer', name: 'Division 1' }],
    ['2026 Summer - Cup - Final.pdf', { season: '2026 Summer', name: 'Cup - Final' }],
    ['Cup.pdf', { name: 'Cup' }],
  ])('splits %s', (name, expected) => {
    expect(parseTableName(file('a', name))).toEqual(expected)
  })
})

describe('groupBySeason', () => {
  it('puts the newest season first and files without a season last, keeping file order', () => {
    const cup = file('e', 'Cup.pdf')
    const winter25a = file('a', '2025/26 Winter - Div 1.pdf')
    const winter25b = file('b', '2025/26 Winter - Div 2.pdf')
    const summer26 = file('c', '2026 Summer - Div 1.pdf')
    const winter26 = file('d', '2026-27 Winter - Div 1.pdf')

    expect(groupBySeason([cup, winter25a, winter25b, summer26, winter26])).toEqual([
      ['2026-27 Winter', [winter26]],
      ['2026 Summer', [summer26]],
      ['2025/26 Winter', [winter25a, winter25b]],
      ['Other', [cup]],
    ])
  })
  it('puts a winter season above the summer before it', () => {
    const summer = file('a', '2025 Summer - Div 1.pdf')
    const winter = file('b', '2025/26 Winter - Div 1.pdf')
    expect(groupBySeason([summer, winter]).map(([season]) => season)).toEqual(['2025/26 Winter', '2025 Summer'])
  })
})

describe('searchFiles', () => {
  const summer = file('a', '2026 Summer - Division 1.pdf')
  const winter = file('b', '2025/26 Winter - Ladies Division.pdf')

  it.each([
    ['', [summer, winter]],
    ['  ', [summer, winter]],
    ['ladies WINTER', [winter]],
    ['26', [summer, winter]],
    ['division 1', [summer]],
    ['division 2', []],
    ['pdf', []],
  ])('finds the right files for "%s"', (search, expected) => {
    expect(searchFiles([summer, winter], search)).toEqual(expected)
  })
})
