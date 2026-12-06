export type FieldOutcome = { status: 'empty' } | { status: 'entered'; value: number }

export type BadLuckEvaluation = {
  dropChance: FieldOutcome
  dryStreak: FieldOutcome
  badLuckChance: string | null
}

const percentFormat = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 2 })

function parseField(text: string): FieldOutcome {
  const trimmed = text.trim()
  if (trimmed === '') return { status: 'empty' }
  return { status: 'entered', value: Number(trimmed) }
}

export function evaluateBadLuck(dropChanceText: string, dryStreakText: string): BadLuckEvaluation {
  const dropChance = parseField(dropChanceText)
  const dryStreak = parseField(dryStreakText)

  if (dropChance.status === 'empty' || dryStreak.status === 'empty') {
    return { dropChance, dryStreak, badLuckChance: null }
  }

  const badLuckFraction = (1 - dropChance.value / 100) ** dryStreak.value
  return { dropChance, dryStreak, badLuckChance: `${percentFormat.format(badLuckFraction * 100)}%` }
}
