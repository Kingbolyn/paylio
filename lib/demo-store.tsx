'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { mockTransactions, getTransactionsByDate } from '@/lib/data/transactions'
import { mockCards } from '@/lib/data/cards'
import { recentRecipients as sampleRecipients } from '@/lib/data/recipients'
import {
  applyTopUp,
  applyTransfer,
  balanceEffect,
  checkTransfer,
  openAccount,
  remainingToday,
  toLocalDate,
} from '@/lib/bank'
import { accountSchema, type DemoAccount } from '@/lib/demo-schema'
import { formatCurrency } from '@/lib/utils'
import type {
  Transaction,
  TransactionCategory,
  SpendingInsight,
  SpendingCategory,
  Card,
  Recipient,
} from '@/types'

// ── Category metadata ──────────────────────────────────────────
const CAT_META: Record<string, { label: string; color: string }> = {
  food: { label: 'Food & Dining', color: '#F59E0B' },
  transport: { label: 'Transport', color: '#3B82F6' },
  shopping: { label: 'Shopping', color: '#8B5CF6' },
  subscription: { label: 'Subscriptions', color: '#F97316' },
  utilities: { label: 'Utilities', color: '#14B8A6' },
  health: { label: 'Health', color: '#10B981' },
  entertainment: { label: 'Entertainment', color: '#EC4899' },
  transfer: { label: 'Transfers', color: '#A78BFA' },
  other: { label: 'Other', color: '#6B7280' },
}

export function computeInsights(
  transactions: Transaction[],
  period: 'week' | 'month' | 'year'
): SpendingInsight {
  const cutoff = new Date()
  if (period === 'week') cutoff.setDate(cutoff.getDate() - 7)
  else if (period === 'month') cutoff.setMonth(cutoff.getMonth() - 1)
  else cutoff.setFullYear(cutoff.getFullYear() - 1)
  const from = toLocalDate(cutoff)

  const byCat: Record<string, number> = {}
  let totalSpent = 0
  let totalReceived = 0
  for (const t of transactions) {
    if (t.date < from) continue
    const effect = balanceEffect(t)
    if (effect > 0) totalReceived += effect
    if (effect < 0) {
      totalSpent -= effect
      byCat[t.category] = (byCat[t.category] ?? 0) - effect
    }
  }

  const categories: SpendingCategory[] = Object.entries(byCat)
    .map(([cat, amount]) => ({
      category: cat as TransactionCategory,
      label: CAT_META[cat]?.label ?? cat,
      amount,
      percentage: totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0,
      color: CAT_META[cat]?.color ?? '#6B7280',
    }))
    .sort((a, b) => b.amount - a.amount)

  return { period, totalSpent, totalReceived, categories }
}

// ── Currency ───────────────────────────────────────────────────
export type SupportedCurrency = DemoAccount['displayCurrency']

export const CURRENCY_RATES: Record<SupportedCurrency, number> = {
  NGN: 1,
  USD: 1650,
  GBP: 2100,
  EUR: 1800,
}

export const CURRENCY_LABELS: Record<SupportedCurrency, string> = {
  NGN: 'Nigerian Naira',
  USD: 'US Dollar',
  GBP: 'British Pound',
  EUR: 'Euro',
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((w) => w[0]?.toUpperCase() ?? '').join('') || 'P'
}

// ── Saved account ──────────────────────────────────────────────
// The whole account lives in the visitor's own browser. Nothing is sent anywhere.
const LS_KEY = 'paylio_demo_v2'
const OLD_KEY = 'paylio_demo_v1'

function parseAccount(raw: string | null): DemoAccount | null {
  if (!raw) return null
  try {
    const result = accountSchema.safeParse(JSON.parse(raw))
    return result.success ? result.data : null
  } catch {
    return null
  }
}

// ── Session: decides between opening an account and using one ──
interface DemoSession {
  /** False until the browser's saved account has been read */
  ready: boolean
  account: DemoAccount | null
  start: (account: DemoAccount) => void
  reset: () => void
  update: (change: (current: DemoAccount) => DemoAccount) => void
  current: () => DemoAccount | null
  unlocked: boolean
  unlock: () => void
}

const SessionCtx = createContext<DemoSession | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [account, setAccount] = useState<DemoAccount | null>(null)
  const [unlocked, setUnlocked] = useState(false)
  // Always the latest account, so two quick actions can never both spend the same money
  const latest = useRef<DemoAccount | null>(null)

  const save = useCallback((next: DemoAccount | null) => {
    latest.current = next
    setAccount(next)
    try {
      if (next) localStorage.setItem(LS_KEY, JSON.stringify(next))
      else localStorage.removeItem(LS_KEY)
    } catch {
      // Storage is blocked or full: the demo still works until the page is closed
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.removeItem(OLD_KEY)
      latest.current = parseAccount(localStorage.getItem(LS_KEY))
      setAccount(latest.current)
    } catch {
      // Storage is blocked: start with no saved account
    }
    setReady(true)

    // Keep a second open tab on the same balance
    function onStorage(e: StorageEvent) {
      if (e.key !== LS_KEY && e.key !== null) return
      latest.current = parseAccount(e.newValue)
      setAccount(latest.current)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const session = useMemo<DemoSession>(
    () => ({
      ready,
      account,
      unlocked,
      unlock: () => setUnlocked(true),
      current: () => latest.current,
      start: (next) => {
        save(next)
        setUnlocked(true)
      },
      reset: () => {
        save(null)
        setUnlocked(false)
      },
      update: (change) => {
        if (latest.current) save(change(latest.current))
      },
    }),
    [ready, account, unlocked, save]
  )

  return <SessionCtx.Provider value={session}>{children}</SessionCtx.Provider>
}

export function useDemoSession(): DemoSession {
  const ctx = useContext(SessionCtx)
  if (!ctx) throw new Error('useDemoSession must be used within DemoProvider')
  return ctx
}

export function createDemoAccount(userName: string, pin: string): DemoAccount {
  return openAccount({
    userName,
    pin,
    sampleTransactions: mockTransactions,
    recentRecipients: sampleRecipients,
  })
}

// ── Store: everything the signed-in screens use ────────────────
export interface DemoStore extends Omit<DemoAccount, 'transactions' | 'pin'> {
  transactions: Transaction[]
  cards: Card[]
  userInitials: string
  groupedTransactions: [string, Transaction[]][]
  remainingToday: number
  /** Shows a naira amount in the currency the visitor picked */
  formatMoney: (naira: number) => string
  setUserName: (name: string) => void
  checkTransfer: (recipient: Recipient, amount: number) => string | null
  /** Records the transfer as completed or failed, and returns its record */
  sendMoney: (input: {
    recipient: Recipient
    amount: number
    note?: string
    refusedBecause?: string
  }) => Transaction
  addMoney: (amount: number) => void
  setPin: (pin: string) => void
  verifyPin: (pin: string) => boolean
  toggleBiometric: () => void
  setCurrency: (currency: SupportedCurrency) => void
  setCardLimit: (cardId: string, limit: number) => void
}

/** Only for screens inside the demo shell, which renders them once an account exists. */
export function useDemoStore(): DemoStore {
  const { account, current, update } = useDemoSession()
  if (!account) throw new Error('useDemoStore needs an open demo account')

  const { pin: _pin, ...open } = account
  const rate = CURRENCY_RATES[account.displayCurrency]
  const formatMoney = (naira: number) => formatCurrency(naira / rate, account.displayCurrency)

  return {
    ...open,
    cards: mockCards.map((card) => {
      const limit = account.cardLimits[card.id]
      return limit === undefined ? card : { ...card, spendingLimit: limit, spendingUsed: 0 }
    }),
    userInitials: getInitials(account.userName),
    groupedTransactions: getTransactionsByDate(account.transactions),
    remainingToday: remainingToday(account.transactions, new Date()),
    formatMoney,
    setUserName: (userName) => update((a) => ({ ...a, userName })),
    checkTransfer: (recipient, amount) =>
      checkTransfer(account, recipient, amount, new Date(), formatMoney),
    sendMoney: (input) => {
      const result = applyTransfer(current() ?? account, input, new Date(), formatMoney)
      update(() => result.account)
      return result.transaction
    },
    addMoney: (amount) => update((a) => applyTopUp(a, amount, new Date()).account),
    setPin: (pin) => update((a) => ({ ...a, pin })),
    verifyPin: (pin) => account.pin === pin,
    toggleBiometric: () => update((a) => ({ ...a, biometricEnabled: !a.biometricEnabled })),
    setCurrency: (displayCurrency) => update((a) => ({ ...a, displayCurrency })),
    setCardLimit: (cardId, limit) =>
      update((a) => ({ ...a, cardLimits: { ...a.cardLimits, [cardId]: limit } })),
  }
}
