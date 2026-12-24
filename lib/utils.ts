import { TransactionCategory } from '@/types'

// ─── Currency formatting ──────────────────────────────────────
export function formatCurrency(
  amount: number,
  currency: string = 'NGN',
  compact: boolean = false
): string {
  if (compact) {
    const abs = Math.abs(amount)
    const sign = amount < 0 ? '-' : ''
    const sym = getCurrencySymbol(currency)
    const tiers: [number, string][] = [
      [1e18, 'Qi'],
      [1e15, 'Qa'],
      [1e12, 'T'],
      [1e9, 'B'],
      [1e6, 'M'],
      [1e3, 'K'],
    ]
    for (const [threshold, label] of tiers) {
      if (abs >= threshold) {
        const value = abs / threshold
        const decimals = value >= 100 ? 0 : value >= 10 ? 1 : 2
        return `${sign}${sym}${value.toFixed(decimals)}${label}`
      }
    }
  }

  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    NGN: '₦',
    USD: '$',
    GBP: '£',
    EUR: '€',
  }
  return symbols[currency] ?? currency
}

// ─── Date formatting ──────────────────────────────────────────
export function formatDate(dateString: string): string {
  // Read as a day in the visitor's own time zone, not as midnight UTC
  const date = new Date(`${dateString}T00:00`)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (isSameDay(date, today)) return 'Today'
  if (isSameDay(date, yesterday)) return 'Yesterday'

  return date.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  })
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  )
}

export function formatTime(timeString: string): string {
  const [hours = 0, minutes = 0] = timeString.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'
  const h = hours % 12 || 12
  return `${h}:${String(minutes).padStart(2, '0')} ${period}`
}

// ─── Account number masking ───────────────────────────────────
export function maskAccountNumber(accountNumber: string): string {
  if (accountNumber.length <= 4) return accountNumber
  const last4 = accountNumber.slice(-4)
  const masked = '*'.repeat(accountNumber.length - 4)
  return `${masked}${last4}`
}

export function formatAccountNumber(accountNumber: string): string {
  return accountNumber.replace(/(\d{4})(?=\d)/g, '$1 ')
}

// ─── Category metadata ────────────────────────────────────────
export function getCategoryLabel(category: TransactionCategory): string {
  const labels: Record<TransactionCategory, string> = {
    food: 'Food & Dining',
    transport: 'Transport',
    shopping: 'Shopping',
    entertainment: 'Entertainment',
    utilities: 'Utilities',
    health: 'Health',
    transfer: 'Transfer',
    subscription: 'Subscription',
    other: 'Other',
  }
  return labels[category] ?? 'Other'
}

export function getCategoryColor(category: TransactionCategory): string {
  const colors: Record<TransactionCategory, string> = {
    food: '#F59E0B',
    transport: '#3B82F6',
    shopping: '#8B5CF6',
    entertainment: '#EC4899',
    utilities: '#14B8A6',
    health: '#10B981',
    transfer: '#6B7280',
    subscription: '#F97316',
    other: '#9CA3AF',
  }
  return colors[category] ?? '#9CA3AF'
}

// ─── Class merging ────────────────────────────────────────────
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

// ─── Number helpers ───────────────────────────────────────────
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function toPercent(value: number, total: number): number {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}
