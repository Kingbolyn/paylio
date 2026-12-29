'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useDemoSession, useDemoStore } from '@/lib/demo-store'
import PinPad from './PinPad'
import ResetDemo from './ResetDemo'

type Mode = 'biometric' | 'pin'
type ScanState = 'idle' | 'scanning'

export default function LoginGate() {
  const { biometricEnabled, verifyPin, userName } = useDemoStore()
  const { unlock } = useDemoSession()
  const [mode, setMode] = useState<Mode>(biometricEnabled ? 'biometric' : 'pin')
  const [scan, setScan] = useState<ScanState>('idle')
  const [pinError, setPinError] = useState('')

  function startBiometric() {
    setScan('scanning')
    setTimeout(() => {
      unlock()
    }, 1600)
  }

  function handlePin(pin: string) {
    if (verifyPin(pin)) {
      unlock()
    } else {
      setPinError('Wrong PIN. Try again.')
      setTimeout(() => setPinError(''), 2200)
    }
  }

  if (mode === 'pin') {
    return (
      <PinPad
        title="Enter your PIN"
        subtitle={`Welcome back, ${userName}`}
        onComplete={handlePin}
        error={pinError}
        onCancel={biometricEnabled ? () => setMode('biometric') : undefined}
        footer={<ResetDemo label="Forgot your PIN? Reset the demo" />}
      />
    )
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-white px-6">
      <div className="flex flex-col items-center gap-5 text-center">
        <p className="text-sm text-soft">Welcome back</p>
        <h1 className="text-2xl font-semibold text-navy">{userName}</h1>

        {/* Fingerprint button */}
        <button
          onClick={startBiometric}
          disabled={scan === 'scanning'}
          className="relative mt-4 flex h-32 w-32 items-center justify-center rounded-full transition-all duration-300 active:opacity-80"
          aria-label="Authenticate with biometrics"
          style={{
            background: scan === 'scanning' ? '#ebf6f3' : '#f1f5f4',
            boxShadow: scan === 'scanning' ? '0 0 48px #ebf6f3' : 'none',
            border: '1px solid #e2e7e8',
          }}
        >
          {scan === 'scanning' && (
            <span
              className="absolute inset-0 animate-ping rounded-full"
              style={{ background: '#ebf6f3' }}
            />
          )}
          {/* Fingerprint SVG */}
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
            <path
              d="M30 8C17.8 8 8 17.8 8 30"
              stroke={scan === 'scanning' ? '#0a7a70' : '#56647b'}
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.3s' }}
            />
            <path
              d="M30 8C42.2 8 52 17.8 52 30"
              stroke={scan === 'scanning' ? '#6a55cf' : '#56647b'}
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.3s' }}
            />
            <path
              d="M18 34C18 26.3 23.4 20 30 20C36.6 20 42 26.3 42 34"
              stroke={scan === 'scanning' ? '#0a7a70' : '#56647b'}
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.3s' }}
            />
            <path
              d="M24 40C24 35.6 26.7 32 30 32C33.3 32 36 35.6 36 40"
              stroke={scan === 'scanning' ? '#6a55cf' : '#56647b'}
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.3s' }}
            />
            <path
              d="M30 40V48"
              stroke={scan === 'scanning' ? '#0a7a70' : '#56647b'}
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.3s' }}
            />
          </svg>
        </button>

        <p
          className="text-sm transition-colors"
          style={{ color: scan === 'scanning' ? '#0a7a70' : '#56647b' }}
        >
          {scan === 'scanning' ? 'Scanning...' : 'Touch to authenticate'}
        </p>

        <button
          onClick={() => setMode('pin')}
          className="mt-2 text-sm font-medium text-teal transition-colors hover:text-teal"
        >
          Use PIN instead
        </button>

        <Link href="/" className="mt-6 text-xs text-soft transition-colors hover:text-soft">
          ← Back to Paylio
        </Link>
      </div>
    </div>
  )
}
