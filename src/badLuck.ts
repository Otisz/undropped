export type FieldOutcome =
  | { status: 'empty' }
  | { status: 'entered'; value: number }
  | { status: 'invalid'; message: string }

export type BadLuckEvaluation = {
  dropChance: FieldOutcome
  dryStreak: FieldOutcome
  badLuckChance: string | null
}

const percentFormat = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 2 })
const decimalPattern = /^-?(\d+\.?\d*|\.\d+)$/
const wholeNumberPattern = /^\d+$/

function parseDropChance(text: string): FieldOutcome {
  const normalized = text.trim().replace(',', '.')
  if (normalized === '') return { status: 'empty' }
  if (!decimalPattern.test(normalized)) return { status: 'invalid', message: 'Enter a number, like 0.5' }
  const value = Number(normalized)
  if (value <= 0 || value >= 100) return { status: 'invalid', message: 'Enter a drop chance above 0 and below 100' }
  return { status: 'entered', value }
}

function parseDryStreak(text: string): FieldOutcome {
  const trimmed = text.trim()
  if (trimmed === '') return { status: 'empty' }
  const value = Number(trimmed)
  if (!wholeNumberPattern.test(trimmed) || !Number.isSafeInteger(value)) {
    return { status: 'invalid', message: 'Enter a whole number of attempts, like 200' }
  }
  return { status: 'entered', value }
}

export function evaluateBadLuck(dropChanceText: string, dryStreakText: string): BadLuckEvaluation {
  const dropChance = parseDropChance(dropChanceText)
  const dryStreak = parseDryStreak(dryStreakText)

  if (dropChance.status !== 'entered' || dryStreak.status !== 'entered') {
    return { dropChance, dryStreak, badLuckChance: null }
  }

  const badLuckFraction = (1 - dropChance.value / 100) ** dryStreak.value
  return { dropChance, dryStreak, badLuckChance: `${percentFormat.format(badLuckFraction * 100)}%` }
}
