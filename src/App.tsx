import { useId, useState } from 'react'
import { evaluateBadLuck, type FieldOutcome } from './badLuck.ts'

type FieldProps = {
  label: string
  inputMode: 'decimal' | 'numeric'
  placeholder: string
  text: string
  outcome: FieldOutcome
  onChange: (text: string) => void
}

function Field({ label, inputMode, placeholder, text, outcome, onChange }: FieldProps) {
  const messageId = useId()
  const isInvalid = outcome.status === 'invalid'

  return (
    <label>
      {label}
      <input
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        placeholder={placeholder}
        value={text}
        aria-invalid={isInvalid}
        aria-describedby={isInvalid ? messageId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {isInvalid && (
        <span id={messageId} className="field-message">
          {outcome.message}
        </span>
      )}
    </label>
  )
}

function App() {
  const [dropChanceText, setDropChanceText] = useState('')
  const [dryStreakText, setDryStreakText] = useState('')
  const { dropChance, dryStreak, badLuckChance } = evaluateBadLuck(dropChanceText, dryStreakText)

  return (
    <main>
      <h1>Undropped</h1>

      <form className="fields" onSubmit={(event) => event.preventDefault()}>
        <Field
          label="Drop chance (%)"
          inputMode="decimal"
          placeholder="e.g. 0.5"
          text={dropChanceText}
          outcome={dropChance}
          onChange={setDropChanceText}
        />
        <Field
          label="Dry streak (attempts)"
          inputMode="numeric"
          placeholder="e.g. 200"
          text={dryStreakText}
          outcome={dryStreak}
          onChange={setDryStreakText}
        />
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
