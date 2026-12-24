// ─── Transaction ─────────────────────────────────────────────
export type TransactionType = 'credit' | 'debit'

export type TransactionCategory =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'utilities'
  | 'health'
  | 'transfer'
  | 'subscription'
  | 'other'

export interface Transaction {
  id: string
  merchant: string
  category: TransactionCategory
  amount: number
  currency: string
  type: TransactionType
  date: string
  time: string
  note?: string
  status: 'completed' | 'pending' | 'failed'
  /** Charged on top of the amount */
  fee?: number
  reference?: string
  balanceAfter?: number
  failureReason?: string
  /** Present on transfers the visitor sends */
  recipient?: Pick<Recipient, 'name' | 'bankName' | 'accountNumber'>
}

// ─── Account ──────────────────────────────────────────────────
export interface Account {
  id: string
  name: string
  accountNumber: string
  balance: number
  currency: string
  type: 'checking' | 'savings'
}

// ─── Card ─────────────────────────────────────────────────────
export type CardStatus = 'active' | 'frozen' | 'expired'
export type CardTheme =
  | 'apex-navy'
  | 'apex-midnight'
  | 'apex-slate'
  | 'apex-dollar'
  | 'apex-sterling'
  | 'apex-euro'
  | 'apex-travel'

export interface Card {
  id: string
  label: string
  last4: string
  fullNumber?: string
  cvv?: string
  network: 'visa' | 'mastercard' | 'verve'
  expiry: string
  status: CardStatus
  spendingLimit?: number
  spendingUsed?: number
  isVirtual: boolean
  currency?: string
  theme?: CardTheme
}

// ─── Contact / Recipient ──────────────────────────────────────
export interface Recipient {
  id: string
  name: string
  bankName: string
  accountNumber: string
  avatarInitials: string
  recentTransfer?: string
}

// ─── Spending Insight ─────────────────────────────────────────
export interface SpendingCategory {
  category: TransactionCategory
  label: string
  amount: number
  percentage: number
  color: string
}

export interface SpendingInsight {
  period: 'week' | 'month' | 'year'
  totalSpent: number
  totalReceived: number
  categories: SpendingCategory[]
}

// ─── Security ─────────────────────────────────────────────────
export interface DeviceSession {
  id: string
  deviceName: string
  location: string
  lastActive: string
  isCurrent: boolean
}

export interface SecuritySettings {
  biometricEnabled: boolean
  twoFactorEnabled: boolean
  transactionPin: boolean
  loginAlerts: boolean
  largeTransferAlert: boolean
  largeTransferThreshold: number
}

// ─── User ─────────────────────────────────────────────────────
export interface User {
  id: string
  firstName: string
  lastName: string
  fullName: string
  initials: string
  email: string
  phone: string
  joinedDate: string
}

// ─── Navigation ───────────────────────────────────────────────
export interface NavItem {
  label: string
  href: string
  icon: string
}
