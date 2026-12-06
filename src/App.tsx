import { useState } from 'react'
import { evaluateBadLuck } from './badLuck.ts'

function App() {
  const [dropChanceText, setDropChanceText] = useState('')
  const [dryStreakText, setDryStreakText] = useState('')
  const { dryStreak, badLuckChance } = evaluateBadLuck(dropChanceText, dryStreakText)

  return (
    <main>
      <h1>Undropped</h1>

      <form className="fields" onSubmit={(event) => event.preventDefault()}>
        <label>
          Drop chance (%)
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="e.g. 0.5"
            value={dropChanceText}
            onChange={(event) => setDropChanceText(event.target.value)}
          />
        </label>
        <label>
          Dry streak (attempts)
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 200"
            value={dryStreakText}
            onChange={(event) => setDryStreakText(event.target.value)}
          />
        </label>
      </form>

      <p className="result" aria-live="polite">
        {badLuckChance !== null && dryStreak.status === 'entered' ? (
          <>
            <strong>{badLuckChance}</strong> chance of going {dryStreak.value}{' '}
            {dryStreak.value === 1 ? 'attempt' : 'attempts'} without a drop
          </>
        ) : (
          <span className="placeholder">Enter a drop chance and a dry streak to see your bad luck chance.</span>
        )}
      </p>

      <p className="footnote">
        Assumes every attempt is an independent roll at the same drop chance, with no bad-luck protection.
      </p>
    </main>
  )
}

export default App
