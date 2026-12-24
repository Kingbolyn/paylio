// The rules of the demo bank. Pure functions, no React and no storage, so every
// rule here can be tested on its own. All amounts are in naira.
import type { Recipient, Transaction } from '@/types'
import type { DemoAccount } from './demo-schema'

export const STARTING_BALANCE = 2_500_000
export const DAILY_TRANSFER_LIMIT = 1_000_000
export const MIN_TRANSFER = 50
export const MAX_TOP_UP = 100_000_000
export const MAX_PIN_TRIES = 3
/** Transfers to other Paylio accounts are free. */
export const OWN_BANK = 'Paylio'

type Format = (naira: number) => string

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

// ── Dates, in the visitor's own time zone ──────────────────────
const pad = (n: number) => String(n).padStart(2, '0')

export function toLocalDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function toLocalTime(d: Date): string {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

// ── Numbers and references ─────────────────────────────────────
function randomDigits(count: number): string {
  const bytes = new Uint32Array(count)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b % 10).join('')
}

/** Demo account numbers all start with 5550, so they are easy to recognise. */
export function createAccountNumber(): string {
  return `5550${randomDigits(6)}`
}

export function createReference(now: Date): string {
  return `PYL${toLocalDate(now).replaceAll('-', '').slice(2)}${randomDigits(8)}`
}

// ── Fees and limits ────────────────────────────────────────────
export function transferFee(amount: number, bankName: string): number {
  if (bankName === OWN_BANK) return 0
  if (amount <= 5_000) return 10
  if (amount <= 50_000) return 25
  return 50
}

/** What a transaction really took from, or added to, the balance. */
export function balanceEffect(t: Transaction): number {
  if (t.status === 'failed') return 0
  return t.type === 'credit' ? t.amount : -(t.amount + (t.fee ?? 0))
}

export function sentToday(transactions: Transaction[], now: Date): number {
  const today = toLocalDate(now)
  return roundMoney(
    transactions
      .filter((t) => t.recipient && t.type === 'debit' && t.status !== 'failed' && t.date === today)
      .reduce((sum, t) => sum + t.amount, 0)
  )
}

export function remainingToday(transactions: Transaction[], now: Date): number {
  return Math.max(0, roundMoney(DAILY_TRANSFER_LIMIT - sentToday(transactions, now)))
}

/** Returns the reason a transfer cannot go through, or null when it can. */
export function checkTransfer(
  account: DemoAccount,
  recipient: Pick<Recipient, 'accountNumber' | 'bankName'>,
  amount: number,
  now: Date,
  format: Format
): string | null {
  if (recipient.bankName === OWN_BANK && recipient.accountNumber === account.accountNumber) {
    return 'This is your own account number.'
  }
  if (!Number.isFinite(amount) || amount < MIN_TRANSFER) {
    return `The smallest transfer is ${format(MIN_TRANSFER)}.`
  }
  const total = roundMoney(amount + transferFee(amount, recipient.bankName))
  if (total > account.balance) {
    return `Not enough money. You need ${format(total)} with the fee, and you have ${format(account.balance)}.`
  }
  const remaining = remainingToday(account.transactions, now)
  if (amount > remaining) {
    return remaining > 0
      ? `Over your daily limit. You can still send ${format(remaining)} today.`
      : 'You have reached your daily limit. You can send again tomorrow.'
  }
  return null
}

// ── Money movements ────────────────────────────────────────────
interface Movement {
  account: DemoAccount
  transaction: Transaction
}

export function applyTransfer(
  account: DemoAccount,
  input: { recipient: Recipient; amount: number; note?: string; refusedBecause?: string },
  now: Date,
  format: Format
): Movement {
  const amount = roundMoney(input.amount)
  const { recipient } = input
  const failureReason =
    input.refusedBecause ?? checkTransfer(account, recipient, amount, now, format)
  const fee = failureReason ? 0 : transferFee(amount, recipient.bankName)
  const balance = failureReason ? account.balance : roundMoney(account.balance - amount - fee)
  const reference = createReference(now)
  const note = input.note?.trim()

  const transaction: Transaction = {
    id: reference,
    reference,
    merchant: recipient.name,
    category: 'transfer',
    amount,
    fee,
    currency: 'NGN',
    type: 'debit',
    date: toLocalDate(now),
    time: toLocalTime(now),
    status: failureReason ? 'failed' : 'completed',
    balanceAfter: balance,
    recipient: {
      name: recipient.name,
      bankName: recipient.bankName,
      accountNumber: recipient.accountNumber,
    },
    ...(note ? { note } : {}),
    ...(failureReason ? { failureReason } : {}),
  }

  const isSame = (r: Recipient) =>
    r.accountNumber === recipient.accountNumber && r.bankName === recipient.bankName

  return {
    transaction,
    account: {
      ...account,
      balance,
      transactions: [transaction, ...account.transactions],
      recentRecipients: failureReason
        ? account.recentRecipients
        : [recipient, ...account.recentRecipients.filter((r) => !isSame(r))].slice(0, 10),
    },
  }
}

export function applyTopUp(account: DemoAccount, value: number, now: Date): Movement {
  const amount = roundMoney(value)
  const balance = roundMoney(account.balance + amount)
  const reference = createReference(now)
  const transaction: Transaction = {
    id: reference,
    reference,
    merchant: 'Money added',
    category: 'transfer',
    amount,
    currency: 'NGN',
    type: 'credit',
    date: toLocalDate(now),
    time: toLocalTime(now),
    status: 'completed',
    balanceAfter: balance,
  }
  return {
    transaction,
    account: { ...account, balance, transactions: [transaction, ...account.transactions] },
  }
}

// ── Opening an account ─────────────────────────────────────────
export function newestFirst(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
}

/** Gives the sample history references and running balances that end at the starting balance. */
export function withRunningBalance(sample: Transaction[], closing: number): Transaction[] {
  let balance = closing
  return newestFirst(sample).map((t) => {
    const row: Transaction = {
      ...t,
      reference: createReference(new Date(`${t.date}T${t.time}`)),
      balanceAfter: balance,
    }
    balance = roundMoney(balance - balanceEffect(t))
    return row
  })
}

export function openAccount(input: {
  userName: string
  pin: string
  sampleTransactions: Transaction[]
  recentRecipients: Recipient[]
}): DemoAccount {
  return {
    userName: input.userName,
    accountNumber: createAccountNumber(),
    pin: input.pin,
    balance: STARTING_BALANCE,
    transactions: withRunningBalance(input.sampleTransactions, STARTING_BALANCE),
    recentRecipients: input.recentRecipients,
    cardLimits: {},
    biometricEnabled: false,
    displayCurrency: 'NGN',
  }
}
