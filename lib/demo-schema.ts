// Everything a visitor types, and everything read back from their browser, is
// checked here before the demo uses it.
import { z } from 'zod'
import { MAX_TOP_UP } from './bank'

export const nameSchema = z
  .string()
  .trim()
  .min(2, 'Enter at least 2 letters.')
  .max(40, 'Keep it under 40 letters.')

export const pinSchema = z.string().regex(/^\d{4}$/, 'Your PIN is 4 numbers.')

const accountNumberSchema = z.string().regex(/^\d{10}$/, 'An account number has 10 numbers.')

export const recipientFormSchema = z.object({
  name: nameSchema,
  bankName: z.string().min(1, 'Choose a bank.'),
  accountNumber: accountNumberSchema,
})

export const topUpSchema = z
  .number({ error: 'Enter a valid amount.' })
  .positive('Enter an amount above zero.')
  .max(MAX_TOP_UP, 'That is above the ₦100,000,000 limit for one top up.')

const recipientSchema = z.object({
  id: z.string(),
  name: z.string(),
  bankName: z.string(),
  accountNumber: z.string(),
  avatarInitials: z.string(),
  recentTransfer: z.string().optional(),
})

const transactionSchema = z.object({
  id: z.string(),
  merchant: z.string(),
  category: z.enum([
    'food',
    'transport',
    'shopping',
    'entertainment',
    'utilities',
    'health',
    'transfer',
    'subscription',
    'other',
  ]),
  amount: z.number().nonnegative(),
  fee: z.number().nonnegative().optional(),
  currency: z.string(),
  type: z.enum(['credit', 'debit']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  note: z.string().optional(),
  status: z.enum(['completed', 'pending', 'failed']),
  reference: z.string().optional(),
  balanceAfter: z.number().optional(),
  failureReason: z.string().optional(),
  recipient: z
    .object({ name: z.string(), bankName: z.string(), accountNumber: z.string() })
    .optional(),
})

export const accountSchema = z.object({
  userName: nameSchema,
  accountNumber: accountNumberSchema,
  pin: pinSchema,
  balance: z.number().nonnegative(),
  transactions: z.array(transactionSchema),
  recentRecipients: z.array(recipientSchema),
  cardLimits: z.record(z.string(), z.number().nonnegative()),
  biometricEnabled: z.boolean(),
  displayCurrency: z.enum(['NGN', 'USD', 'GBP', 'EUR']),
})

export type DemoAccount = z.infer<typeof accountSchema>
