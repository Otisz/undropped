import { expect, test } from 'vitest'
import { evaluateBadLuck } from './badLuck.ts'

test('70% drop chance with a dry streak of 3 gives a 2.7% bad luck chance', () => {
  const evaluation = evaluateBadLuck('70', '3')

  expect(evaluation.dropChance).toEqual({ status: 'entered', value: 70 })
  expect(evaluation.dryStreak).toEqual({ status: 'entered', value: 3 })
  expect(evaluation.badLuckChance).toBe('2.7%')
})

test('a dry streak of 0 gives a 100% bad luck chance', () => {
  expect(evaluateBadLuck('70', '0').badLuckChance).toBe('100%')
})

test('empty fields are reported as not entered yet and give no result', () => {
  expect(evaluateBadLuck('', '')).toEqual({
    dropChance: { status: 'empty' },
    dryStreak: { status: 'empty' },
    badLuckChance: null,
  })
  expect(evaluateBadLuck('70', '').badLuckChance).toBeNull()
  expect(evaluateBadLuck('', '3').badLuckChance).toBeNull()
})
