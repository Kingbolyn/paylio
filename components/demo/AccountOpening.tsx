'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { createDemoAccount, useDemoSession } from '@/lib/demo-store'
import { nameSchema, type DemoAccount } from '@/lib/demo-schema'
import { formatCurrency } from '@/lib/utils'
import PayloLogo from '@/components/marketing/PayloLogo'
import { Daylight } from '@/components/ui'
import PinPad from './PinPad'

type Step = 'name' | 'pin' | 'confirm-pin' | 'ready'

export default function AccountOpening() {
  const { start } = useDemoSession()
  const [step, setStep] = useState<Step>('name')
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState('')
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')
  const [account, setAccount] = useState<DemoAccount | null>(null)

  function submitName() {
    const result = nameSchema.safeParse(name)
    if (!result.success) {
      setNameError(result.error.issues[0]?.message ?? 'Enter your name.')
      return
    }
    setName(result.data)
    setStep('pin')
  }

  function confirmPin(entered: string) {
    if (entered !== pin) {
      setPinError('Those PINs were different. Choose one again.')
      setStep('pin')
      return
    }
    setAccount(createDemoAccount(name, entered))
    setStep('ready')
  }

  if (step === 'pin')
    return (
      <PinPad
        key="choose"
        title="Choose a PIN"
        subtitle="You will need it for every transfer. Use a made-up one, not your bank PIN."
        error={pinError}
        onComplete={(entered) => {
          setPin(entered)
          setPinError('')
          setStep('confirm-pin')
        }}
        onCancel={() => setStep('name')}
        cancelLabel="Back"
      />
    )

  if (step === 'confirm-pin')
    return (
      <PinPad
        key="confirm"
        title="Enter it again"
        subtitle="So we know it is the one you meant."
        onComplete={confirmPin}
        onCancel={() => setStep('pin')}
        cancelLabel="Back"
      />
    )

  if (step === 'ready' && account)
    return (
      <Stage>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-navy">Your account is open.</h1>
          <p className="text-sm text-soft">
            Welcome, {account.userName.split(/\s+/)[0]}. Here is where your money lives.
          </p>
        </div>

        <dl className="w-full divide-y divide-line rounded-3xl border border-line bg-mist px-5">
          <Row label="Account number">
            <span className="">{account.accountNumber}</span>
          </Row>
          <Row label="Account name">{account.userName}</Row>
          <Row label="Starting balance">
            <span className="text-teal">{formatCurrency(account.balance)}</span>
          </Row>
        </dl>

        <p className="text-center text-xs leading-relaxed text-soft">
          This is a demo with pretend money, saved only in this browser. We added a few weeks of
          sample activity so there is something to explore.
        </p>

        <PrimaryButton onClick={() => start(account)}>Go to my account</PrimaryButton>
      </Stage>
    )

  return (
    <Stage>
      <PayloLogo size={44} wordmark />

      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-medium tracking-tight text-navy">
          Open your
          <br />
          demo account
        </h1>
        <p className="text-sm text-soft">
          It takes a name and a PIN. No email, no card, no real money.
        </p>
      </div>

      <div className="w-full">
        <label htmlFor="account-name" className="mb-2 block text-xs font-semibold text-soft">
          Your name
        </label>
        <input
          id="account-name"
          autoFocus
          type="text"
          autoComplete="off"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setNameError('')
          }}
          onKeyDown={(e) => e.key === 'Enter' && submitName()}
          aria-invalid={Boolean(nameError)}
          aria-describedby="account-name-error"
          placeholder="Any name you like"
          className="w-full rounded-2xl border-[1.5px] border-line bg-mist px-5 py-4 text-lg font-medium text-navy placeholder-soft outline-none transition-colors duration-200 focus:border-teal/25"
        />
        <p id="account-name-error" role="alert" className="mt-2 min-h-[1rem] text-xs text-red-700">
          {nameError}
        </p>
      </div>

      <PrimaryButton onClick={submitName} disabled={!name.trim()}>
        Continue
      </PrimaryButton>

      <Link href="/" className="text-xs text-soft transition-colors hover:text-navy">
        Back to Paylio
      </Link>
    </Stage>
  )
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <Daylight className="flex min-h-dvh flex-col items-center justify-center px-6 py-10">
      <div className="flex w-full max-w-sm animate-fade-in flex-col items-center gap-7 rounded-[28px] bg-white px-6 py-9 text-navy">
        {children}
      </div>
    </Daylight>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <dt className="text-xs font-medium text-soft">{label}</dt>
      <dd className="min-w-0 break-words text-right text-sm font-semibold tabular-nums text-navy">
        {children}
      </dd>
    </div>
  )
}

function PrimaryButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void
  disabled?: boolean
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-[14px] bg-navy py-4 text-base font-semibold text-white transition-all duration-150 hover:bg-navy-soft active:scale-[0.98] disabled:opacity-30"
    >
      {children}
    </button>
  )
}
