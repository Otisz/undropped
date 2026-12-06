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
const scientificThresholdLog10Percent = -6
const superscriptChars: Record<string, string> = {
  '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
}

function toSuperscript(value: number): string {
  return [...String(value)].map((char) => superscriptChars[char]).join('')
}

// Works in log space so extreme dry streaks don't underflow to 0
function formatBadLuckChance(dropChancePercent: number, dryStreak: number): string {
  const log10Percent = (dryStreak * Math.log1p(-dropChancePercent / 100)) / Math.LN10 + 2
  if (log10Percent >= scientificThresholdLog10Percent) {
    const percent = (1 - dropChancePercent / 100) ** dryStreak * 100
    return `${percentFormat.format(percent)}%`
  }

  let exponent = Math.floor(log10Percent)
  let mantissa = Number((10 ** (log10Percent - exponent)).toFixed(1))
  if (mantissa >= 10) {
    mantissa /= 10
    exponent += 1
  }
  return `${mantissa.toFixed(1)} × 10${toSuperscript(exponent)} %`
}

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

  return { dropChance, dryStreak, badLuckChance: formatBadLuckChance(dropChance.value, dryStreak.value) }
}

// Returns null when the step isn't possible, so the caller can disable that button
export function stepDryStreak(text: string, delta: 1 | -1): string | null {
  const dryStreak = parseDryStreak(text)
  if (dryStreak.status === 'invalid') return null
  const next = (dryStreak.status === 'empty' ? 0 : dryStreak.value) + delta
  if (next < 0 || !Number.isSafeInteger(next)) return null
  return String(next)
}
