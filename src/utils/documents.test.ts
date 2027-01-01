import { describe, expect, it } from 'vitest'
import { file } from '../test/drive'
import { formatDate, getDisplayName, groupBySeason } from './documents'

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

describe('groupBySeason', () => {
  it('groups by the text before " - " and keeps file order', () => {
    const a = file('a', 'Winter 25-26 - Div 1.pdf')
    const b = file('b', 'Summer 25 - Div 1.pdf')
    const c = file('c', 'Winter 25-26 - Div 2.pdf')
    expect(groupBySeason([a, b, c])).toEqual({ 'Winter 25-26': [a, c], 'Summer 25': [b] })
  })

  it('gives a file with no separator its own group', () => {
    const a = file('a', 'Cup.pdf')
    expect(groupBySeason([a])).toEqual({ 'Cup.pdf': [a] })
  })
})
