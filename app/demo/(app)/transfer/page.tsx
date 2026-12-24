'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Recipient, Transaction } from '@/types'
import {
  RecipientSearch,
  AmountEntry,
  TransferConfirm,
  TransferSuccess,
} from '@/components/transfer'
import PinPad from '@/components/demo/PinPad'
import { MAX_PIN_TRIES, roundMoney } from '@/lib/bank'
import { useDemoStore, CURRENCY_RATES } from '@/lib/demo-store'

type Step = 'recipient' | 'amount' | 'confirm' | 'pin' | 'result'

export default function TransferPage() {
  const { sendMoney, verifyPin, displayCurrency, formatMoney } = useDemoStore()
  const router = useRouter()

  const [step, setStep] = useState<Step>('recipient')
  const [recipient, setRecipient] = useState<Recipient | null>(null)
  const [typedAmount, setTypedAmount] = useState('0')
  const [note, setNote] = useState('')
  const [wrongPins, setWrongPins] = useState(0)
  const [result, setResult] = useState<Transaction | null>(null)

  const amount = roundMoney((parseFloat(typedAmount) || 0) * CURRENCY_RATES[displayCurrency])

  function handlePin(entered: string) {
    if (!recipient) return
    const correct = verifyPin(entered)
    const wrong = correct ? wrongPins : wrongPins + 1
    if (!correct && wrong < MAX_PIN_TRIES) {
      setWrongPins(wrong)
      return
    }
    setResult(
      sendMoney({
        recipient,
        amount,
        note,
        refusedBecause: correct ? undefined : `The wrong PIN was entered ${MAX_PIN_TRIES} times.`,
      })
    )
    setStep('result')
  }

  function handleReset() {
    setStep('recipient')
    setRecipient(null)
    setTypedAmount('0')
    setNote('')
    setWrongPins(0)
    setResult(null)
  }

  if (step === 'result' && result)
    return <TransferSuccess transaction={result} onSendAnother={handleReset} />

  if (step === 'recipient' || !recipient)
    return (
      <RecipientSearch
        onSelect={(r) => {
          setRecipient(r)
          setStep('amount')
        }}
        onBack={() => router.push('/demo/home')}
      />
    )

  if (step === 'amount')
    return (
      <AmountEntry
        recipient={recipient}
        initialAmount={typedAmount}
        initialNote={note}
        onConfirm={(a, n) => {
          setTypedAmount(a)
          setNote(n)
          setStep('confirm')
        }}
        onBack={() => setStep('recipient')}
      />
    )

  if (step === 'confirm')
    return (
      <TransferConfirm
        recipient={recipient}
        amount={amount}
        note={note}
        onConfirm={() => setStep('pin')}
        onBack={() => setStep('amount')}
      />
    )

  const triesLeft = MAX_PIN_TRIES - wrongPins
  return (
    <PinPad
      title="Confirm with your PIN"
      subtitle={`Sending ${formatMoney(amount)} to ${recipient.name}`}
      onComplete={handlePin}
      onCancel={() => setStep('confirm')}
      error={
        wrongPins > 0 ? `Wrong PIN. ${triesLeft} ${triesLeft === 1 ? 'try' : 'tries'} left.` : ''
      }
    />
  )
}
