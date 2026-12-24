'use client'

import { useState, type ReactNode } from 'react'
import { createDemoAccount, useDemoSession } from '@/lib/demo-store'
import { nameSchema, type DemoAccount } from '@/lib/demo-schema'
import { formatCurrency } from '@/lib/utils'
import PayloLogo from '@/components/marketing/PayloLogo'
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
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Your account is open.
          </h1>
          <p className="text-sm text-white/55">
            Welcome, {account.userName.split(/\s+/)[0]}. Here is where your money lives.
          </p>
        </div>

        <dl className="w-full divide-y divide-white/[0.07] rounded-3xl border border-white/[0.09] bg-white/[0.05] px-5">
          <Row label="Account number">
            <span className="tracking-wider">{account.accountNumber}</span>
          </Row>
          <Row label="Account name">{account.userName}</Row>
          <Row label="Starting balance">
            <span className="text-teal">{formatCurrency(account.balance)}</span>
          </Row>
        </dl>

        <p className="text-center text-xs leading-relaxed text-white/50">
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
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          Open your
          <br />
          demo account
        </h1>
        <p className="text-sm text-white/55">
          It takes a name and a PIN. No email, no card, no real money.
        </p>
      </div>

      <div className="w-full">
        <label htmlFor="account-name" className="mb-2 block text-xs font-semibold text-white/55">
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
          className="w-full rounded-2xl border-[1.5px] border-white/10 bg-white/[0.07] px-5 py-4 text-lg font-medium text-white placeholder-white/25 outline-none transition-colors duration-200 focus:border-teal/55"
        />
        <p id="account-name-error" role="alert" className="mt-2 min-h-[1rem] text-xs text-red-400">
          {nameError}
        </p>
      </div>

      <PrimaryButton onClick={submitName} disabled={!name.trim()}>
        Continue
      </PrimaryButton>

      <a href="/" className="text-xs text-white/40 transition-colors hover:text-white/65">
        Back to Paylio
      </a>
    </Stage>
  )
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#08091A] px-6 py-10">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/4 top-1/4 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: 'rgba(20,184,166,0.25)', opacity: 0.55 }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 h-64 w-64 rounded-full blur-3xl"
          style={{ background: 'rgba(124,58,237,0.35)', opacity: 0.35 }}
        />
      </div>
      <div className="relative z-10 flex w-full max-w-sm animate-fade-in flex-col items-center gap-7">
        {children}
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <dt className="text-xs font-medium text-white/50">{label}</dt>
      <dd className="min-w-0 break-words text-right text-sm font-semibold tabular-nums text-white">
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
      className="w-full rounded-full bg-teal py-4 text-base font-bold text-navy transition-all duration-150 hover:bg-teal-light active:scale-[0.98] disabled:opacity-30"
    >
      {children}
    </button>
  )
}
