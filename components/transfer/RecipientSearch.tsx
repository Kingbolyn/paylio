'use client'

import { useState } from 'react'
import { Recipient } from '@/types'
import { Input } from '@/components/ui'
import { mockRecipients } from '@/lib/data'
import { useDemoStore } from '@/lib/demo-store'
import RecipientCard from './RecipientCard'

interface RecipientSearchProps {
  onSelect: (r: Recipient) => void
  onBack: () => void
}

const NIGERIAN_BANKS = [
  'Access Bank',
  'Fidelity Bank',
  'First Bank',
  'GTBank',
  'Kuda Bank',
  'Moniepoint',
  'OPay',
  'PalmPay',
  'Polaris Bank',
  'Stanbic IBTC',
  'Sterling Bank',
  'UBA',
  'Union Bank',
  'Unity Bank',
  'Wema Bank',
  'Zenith Bank',
]

const US_BANKS = [
  'Bank of America',
  'Chase Bank',
  'Citibank',
  'Goldman Sachs',
  'TD Bank',
  'US Bank',
  'Wells Fargo',
]

const UK_BANKS = [
  'Barclays',
  'HSBC UK',
  'Lloyds Bank',
  'Monzo',
  'NatWest',
  'Revolut',
  'Starling Bank',
]

const EU_BANKS = [
  'BNP Paribas',
  'Deutsche Bank',
  'ING Bank',
  'N26',
  'Revolut EU',
  'Santander EU',
  'Société Générale',
]

const ALL_BANKS = [
  { group: 'Nigeria', banks: NIGERIAN_BANKS },
  { group: 'United States', banks: US_BANKS },
  { group: 'United Kingdom', banks: UK_BANKS },
  { group: 'Europe', banks: EU_BANKS },
]

export default function RecipientSearch({ onSelect, onBack }: RecipientSearchProps) {
  const { recentRecipients } = useDemoStore()
  const [query, setQuery] = useState('')
  const [showNewForm, setShowNewForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [newBank, setNewBank] = useState('')
  const [newAccount, setNewAccount] = useState('')
  const [bankQuery, setBankQuery] = useState('')
  const [showBankList, setShowBankList] = useState(false)

  const allBankNames = ALL_BANKS.flatMap((g) => g.banks)

  const filtered = query.trim()
    ? mockRecipients.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.bankName.toLowerCase().includes(query.toLowerCase())
      )
    : mockRecipients

  const filteredGroups = ALL_BANKS.map((g) => ({
    ...g,
    banks: bankQuery.trim()
      ? g.banks.filter((b) => b.toLowerCase().includes(bankQuery.toLowerCase()))
      : g.banks,
  })).filter((g) => g.banks.length > 0)

  function handleNewRecipient() {
    if (!newName.trim() || !newBank || !newAccount.trim()) return
    const initials = newName
      .trim()
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
    onSelect({
      id: `custom_${Date.now()}`,
      name: newName.trim(),
      bankName: newBank,
      accountNumber: newAccount.trim(),
      avatarInitials: initials,
    })
  }

  if (showNewForm) {
    return (
      <div className="flex min-h-dvh flex-col bg-navy">
        {/* Header */}
        <div className="flex items-center gap-4 px-5 pb-3 pt-4">
          <button
            onClick={() => setShowNewForm(false)}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-white/60 transition-all hover:bg-white/[0.11] hover:text-white"
          >
            <BackIcon />
          </button>
          <h1 className="text-lg font-bold text-white">New Recipient</h1>
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 pb-32 pt-2">
          {/* Name */}
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-white/40">
              Full Name
            </label>
            <input
              className="w-full rounded-2xl border border-white/[0.10] bg-white/[0.06] px-4 py-3.5 text-sm text-white placeholder:text-white/25 focus:border-teal/40 focus:outline-none focus:ring-1 focus:ring-teal/20"
              placeholder="e.g. Amaka Johnson"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              autoFocus
            />
          </div>

          {/* Bank selector */}
          <div className="relative">
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-white/40">
              Bank
            </label>
            <button
              type="button"
              onClick={() => setShowBankList((v) => !v)}
              className="flex w-full items-center justify-between rounded-2xl border border-white/[0.10] bg-white/[0.06] px-4 py-3.5 text-sm transition-colors focus:border-teal/40 focus:outline-none"
            >
              <span className={newBank ? 'text-white' : 'text-white/25'}>
                {newBank || 'Select bank'}
              </span>
              <ChevronIcon open={showBankList} />
            </button>

            {showBankList && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowBankList(false)} />
                <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-2xl border border-white/[0.10] bg-[#0F2547] shadow-2xl">
                  <div className="border-b border-white/[0.08] p-2">
                    <input
                      className="w-full rounded-xl bg-white/[0.08] px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none"
                      placeholder="Search banks..."
                      value={bankQuery}
                      onChange={(e) => setBankQuery(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      autoFocus
                    />
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {filteredGroups.map((g) => (
                      <div key={g.group}>
                        <p className="px-4 pb-1 pt-2.5 text-[10px] font-bold uppercase tracking-widest text-white/30">
                          {g.group}
                        </p>
                        {g.banks.map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => {
                              setNewBank(bank)
                              setBankQuery('')
                              setShowBankList(false)
                            }}
                            className="flex w-full items-center px-4 py-2.5 text-left text-sm text-white/80 transition-colors hover:bg-white/[0.06]"
                          >
                            {bank}
                          </button>
                        ))}
                      </div>
                    ))}
                    {filteredGroups.length === 0 && (
                      <p className="px-4 py-3 text-sm text-white/30">No banks match</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Account number */}
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-white/40">
              Account Number
            </label>
            <input
              className="w-full rounded-2xl border border-white/[0.10] bg-white/[0.06] px-4 py-3.5 text-sm text-white placeholder:text-white/25 focus:border-teal/40 focus:outline-none focus:ring-1 focus:ring-teal/20"
              placeholder="10-digit account number"
              value={newAccount}
              onChange={(e) => setNewAccount(e.target.value.replace(/\D/g, '').slice(0, 10))}
              inputMode="numeric"
            />
          </div>
        </div>

        {/* Confirm button */}
        <div className="px-5 pb-10 pt-4">
          <button
            onClick={handleNewRecipient}
            disabled={!newName.trim() || !newBank || newAccount.length < 10}
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-teal text-sm font-bold text-navy transition-all active:scale-[0.98] disabled:opacity-35"
          >
            Continue
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-navy">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 pb-3 pt-4">
        <button
          onClick={onBack}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-white/60 transition-all hover:bg-white/[0.11] hover:text-white"
        >
          <BackIcon />
        </button>
        <h1 className="text-lg font-bold text-white">Send Money</h1>
      </div>

      {/* Search */}
      <div className="px-5 pb-4">
        <Input
          placeholder="Search name or bank..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          leftIcon={<SearchIcon />}
          autoFocus
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Recent — only shown when not searching */}
        {!query && recentRecipients.length > 0 && (
          <div className="mb-5">
            <p className="mb-3 px-5 text-xs font-semibold uppercase tracking-[0.07em] text-white/35">
              Recent
            </p>
            <div className="flex items-start gap-5 overflow-x-auto px-5 pb-1">
              {recentRecipients.map((r) => (
                <RecipientCard key={r.id} recipient={r} onSelect={onSelect} compact />
              ))}
            </div>
          </div>
        )}

        {/* All contacts / filtered results */}
        <div>
          <p className="mb-1 px-5 text-xs font-semibold uppercase tracking-[0.07em] text-white/35">
            {query ? `Results (${filtered.length})` : 'All Contacts'}
          </p>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-5 py-12">
              <p className="text-center text-sm text-white/40">
                No contacts match &ldquo;{query}&rdquo;
              </p>
              <button
                onClick={() => setShowNewForm(true)}
                className="mt-1 flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-5 py-2.5 text-sm font-semibold text-teal transition-all hover:bg-teal/20"
              >
                <PlusIcon /> Send to new recipient
              </button>
            </div>
          ) : (
            <div className="flex flex-col pb-24">
              {filtered.map((r) => (
                <RecipientCard key={r.id} recipient={r} onSelect={onSelect} />
              ))}
            </div>
          )}
        </div>

        {/* New recipient entry point */}
        {!query && (
          <div className="px-5 pb-28 pt-2">
            <button
              onClick={() => setShowNewForm(true)}
              className="group flex h-14 w-full items-center justify-center gap-2 rounded-3xl border border-dashed border-white/[0.14] text-white/35 transition-all hover:border-teal/30 hover:text-teal"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs">
                +
              </span>
              <span className="text-sm font-medium">New Recipient</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      className={`text-white/40 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
