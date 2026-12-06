import { evaluateBadLuck } from './badLuck.ts'

export type ShareableInputs = {
  dropChanceText: string
  dryStreakText: string
}

const dropChanceParam = 'chance'
const dryStreakParam = 'streak'

export function readInputsFromQuery(search: string): ShareableInputs {
  const params = new URLSearchParams(search)
  const dropChanceText = params.get(dropChanceParam) ?? ''
  const dryStreakText = params.get(dryStreakParam) ?? ''
  const { dropChance, dryStreak } = evaluateBadLuck(dropChanceText, dryStreakText)
  return {
    dropChanceText: dropChance.status === 'entered' ? dropChanceText : '',
    dryStreakText: dryStreak.status === 'entered' ? dryStreakText : '',
  }
}

export function toQuery({ dropChanceText, dryStreakText }: ShareableInputs): string {
  const params = new URLSearchParams()
  const dropChance = dropChanceText.trim().replace(',', '.')
  const dryStreak = dryStreakText.trim()
  if (dropChance !== '') params.set(dropChanceParam, dropChance)
  if (dryStreak !== '') params.set(dryStreakParam, dryStreak)
  const query = params.toString()
  return query === '' ? '' : `?${query}`
}
