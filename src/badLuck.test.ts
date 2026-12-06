import { expect, test } from 'vitest'
import { evaluateBadLuck, stepDryStreak } from './badLuck.ts'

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
  expect(evaluateBadLuck('   ', '  ')).toEqual(evaluateBadLuck('', ''))
})

test('a comma is accepted as the decimal separator in the drop chance', () => {
  expect(evaluateBadLuck('0,5', '200')).toEqual(evaluateBadLuck('0.5', '200'))
  expect(evaluateBadLuck('0,5', '200').dropChance).toEqual({ status: 'entered', value: 0.5 })
})

test('surrounding whitespace is ignored in both fields', () => {
  expect(evaluateBadLuck('  70 ', '\t3  ')).toEqual(evaluateBadLuck('70', '3'))
})

test('a non-numeric drop chance shows a message and gives no result', () => {
  const evaluation = evaluateBadLuck('abc', '3')

  expect(evaluation.dropChance).toEqual({ status: 'invalid', message: 'Enter a number, like 0.5' })
  expect(evaluation.badLuckChance).toBeNull()
})

test('a drop chance of 0 or lower, or 100 or higher, shows a message and gives no result', () => {
  for (const dropChanceText of ['0', '-5', '100', '150']) {
    const evaluation = evaluateBadLuck(dropChanceText, '3')

    expect(evaluation.dropChance).toEqual({
      status: 'invalid',
      message: 'Enter a drop chance above 0 and below 100',
    })
    expect(evaluation.badLuckChance).toBeNull()
  }
})

test('a negative or non-whole dry streak shows a message and gives no result', () => {
  for (const dryStreakText of ['-1', '2.5', '2,5', 'abc']) {
    const evaluation = evaluateBadLuck('70', dryStreakText)

    expect(evaluation.dryStreak).toEqual({ status: 'invalid', message: 'Enter a whole number of attempts, like 200' })
    expect(evaluation.badLuckChance).toBeNull()
  }
})

test('both fields can be invalid at once', () => {
  const evaluation = evaluateBadLuck('abc', '-1')

  expect(evaluation.dropChance.status).toBe('invalid')
  expect(evaluation.dryStreak.status).toBe('invalid')
  expect(evaluation.badLuckChance).toBeNull()
})

test('a dry streak too large to count exactly shows a message and gives no result', () => {
  const evaluation = evaluateBadLuck('70', '9'.repeat(400))

  expect(evaluation.dryStreak).toEqual({ status: 'invalid', message: 'Enter a whole number of attempts, like 200' })
  expect(evaluation.badLuckChance).toBeNull()
})

test('a small bad luck chance keeps 2 significant figures in plain notation', () => {
  expect(evaluateBadLuck('1', '1000').badLuckChance).toBe('0.0043%')
})

test('a bad luck chance below 0.000001% is shown in scientific notation', () => {
  expect(evaluateBadLuck('1', '2770').badLuckChance).toBe('8.1 × 10⁻¹¹ %')
})

test('bad luck chances just above and just below 0.000001% switch between plain and scientific notation', () => {
  expect(evaluateBadLuck('50', '26').badLuckChance).toBe('0.0000015%')
  expect(evaluateBadLuck('50', '27').badLuckChance).toBe('7.5 × 10⁻⁷ %')
})

test('an extreme dry streak still shows a scientific-notation value instead of 0%', () => {
  expect(evaluateBadLuck('1', '100000').badLuckChance).toBe('3.3 × 10⁻⁴³⁵ %')
})

test('stepping a dry streak adds or removes one attempt', () => {
  expect(stepDryStreak('200', 1)).toBe('201')
  expect(stepDryStreak('200', -1)).toBe('199')
  expect(stepDryStreak(' 7 ', 1)).toBe('8')
})

test('stepping an empty dry streak up starts at 1, and down is not possible', () => {
  expect(stepDryStreak('', 1)).toBe('1')
  expect(stepDryStreak('', -1)).toBeNull()
})

test('a dry streak cannot be stepped below 0', () => {
  expect(stepDryStreak('0', -1)).toBeNull()
  expect(stepDryStreak('1', -1)).toBe('0')
})

test('an invalid dry streak cannot be stepped', () => {
  expect(stepDryStreak('abc', 1)).toBeNull()
  expect(stepDryStreak('abc', -1)).toBeNull()
})

test('a dry streak cannot be stepped past the largest safe whole number', () => {
  expect(stepDryStreak(String(Number.MAX_SAFE_INTEGER), 1)).toBeNull()
})
