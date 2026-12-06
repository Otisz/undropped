import { useEffect, useId, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { evaluateBadLuck, type FieldOutcome } from './badLuck.ts'
import { readInputsFromQuery, toQuery } from './shareLink.ts'

type FieldProps = {
  label: string
  inputMode: 'decimal' | 'numeric'
  placeholder: string
  text: string
  outcome: FieldOutcome
  onChange: (text: string) => void
}

function NumberField({ label, inputMode, placeholder, text, outcome, onChange }: FieldProps) {
  const inputId = useId()
  const messageId = useId()
  const isInvalid = outcome.status === 'invalid'

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <Input
        id={inputId}
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        placeholder={placeholder}
        value={text}
        aria-invalid={isInvalid}
        aria-describedby={isInvalid ? messageId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {isInvalid && <FieldError id={messageId}>{outcome.message}</FieldError>}
    </Field>
  )
}

function App() {
  const [initialInputs] = useState(() => readInputsFromQuery(window.location.search))
  const [dropChanceText, setDropChanceText] = useState(initialInputs.dropChanceText)
  const [dryStreakText, setDryStreakText] = useState(initialInputs.dryStreakText)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const { dropChance, dryStreak, badLuckChance } = evaluateBadLuck(dropChanceText, dryStreakText)

  useEffect(() => {
    const url = window.location.pathname + toQuery({ dropChanceText, dryStreakText }) + window.location.hash
    window.history.replaceState(window.history.state, '', url)
  }, [dropChanceText, dryStreakText])

  function changeDropChance(text: string) {
    setDropChanceText(text)
    setCopyStatus('idle')
  }

  function changeDryStreak(text: string) {
    setDryStreakText(text)
    setCopyStatus('idle')
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-12 sm:py-20">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl tracking-tight">Undropped</CardTitle>
          <CardDescription>How unlikely is it that this item still hasn't dropped for you?</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          <form className="grid gap-4 sm:grid-cols-2 sm:items-start" onSubmit={(event) => event.preventDefault()}>
            <NumberField
              label="Drop chance (%)"
              inputMode="decimal"
              placeholder="e.g. 0.5"
              text={dropChanceText}
              outcome={dropChance}
              onChange={changeDropChance}
            />
            <NumberField
              label="Dry streak (attempts)"
              inputMode="numeric"
              placeholder="e.g. 200"
              text={dryStreakText}
              outcome={dryStreak}
              onChange={changeDryStreak}
            />
          </form>

          <Separator />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div aria-live="polite" className="min-w-0">
              {badLuckChance !== null && dryStreak.status === 'entered' ? (
                <>
                  <p className="text-4xl font-semibold tracking-tight text-primary tabular-nums break-words">
                    {badLuckChance}
                  </p>
                  <p className="mt-1 text-base text-muted-foreground">
                    chance of going {dryStreak.value} {dryStreak.value === 1 ? 'attempt' : 'attempts'} without a drop
                  </p>
                </>
              ) : (
                <p className="text-base text-muted-foreground">
                  Enter a drop chance and a dry streak to see your bad luck chance.
                </p>
              )}
            </div>
            <Button type="button" variant="outline" className="shrink-0" onClick={copyLink}>
              {copyStatus === 'copied' ? <Check /> : <Copy />}
              {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'failed' ? 'Copy failed' : 'Copy link'}
            </Button>
          </div>
        </CardContent>

        <CardFooter>
          <p className="text-base text-muted-foreground">
            Assumes every attempt is an independent roll at the same drop chance, with no bad-luck protection.
          </p>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
