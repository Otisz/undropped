import { expect, test } from 'vitest'
import { readInputsFromQuery, toQuery } from './shareLink.ts'

test('valid chance and streak parameters fill both fields', () => {
  expect(readInputsFromQuery('?chance=0.5&streak=150')).toEqual({ dropChanceText: '0.5', dryStreakText: '150' })
})

test('invalid or missing parameters leave their field empty', () => {
  expect(readInputsFromQuery('?chance=abc&streak=150')).toEqual({ dropChanceText: '', dryStreakText: '150' })
  expect(readInputsFromQuery('?chance=0.5&streak=-1')).toEqual({ dropChanceText: '0.5', dryStreakText: '' })
  expect(readInputsFromQuery('?chance=100&streak=2.5')).toEqual({ dropChanceText: '', dryStreakText: '' })
  expect(readInputsFromQuery('?streak=150')).toEqual({ dropChanceText: '', dryStreakText: '150' })
  expect(readInputsFromQuery('')).toEqual({ dropChanceText: '', dryStreakText: '' })
})

test('the inputs are written as chance and streak query parameters', () => {
  expect(toQuery({ dropChanceText: '0.5', dryStreakText: '150' })).toBe('?chance=0.5&streak=150')
})

test('empty inputs are left out of the query', () => {
  expect(toQuery({ dropChanceText: '0.5', dryStreakText: '' })).toBe('?chance=0.5')
  expect(toQuery({ dropChanceText: '', dryStreakText: '  ' })).toBe('')
})

test('a comma decimal drop chance is written with a dot', () => {
  expect(toQuery({ dropChanceText: '0,5', dryStreakText: '150' })).toBe('?chance=0.5&streak=150')
})

test('a link written from the inputs reads back the same inputs', () => {
  const inputs = { dropChanceText: '0.5', dryStreakText: '150' }
  expect(readInputsFromQuery(toQuery(inputs))).toEqual(inputs)
})
