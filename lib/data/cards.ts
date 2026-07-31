import { Card } from '@/types'

export const mockCards: Card[] = [
  {
    id: 'card_001',
    label: 'Main Card',
    last4: '4821',
    fullNumber: '4139 5520 7763 4821',
    cvv: '472',
    network: 'visa',
    expiry: '09/28',
    status: 'active',
    spendingLimit: undefined,
    spendingUsed: undefined,
    isVirtual: false,
  },
  {
    id: 'card_002',
    label: 'Virtual Card',
    last4: '3307',
    fullNumber: '5412 8891 0044 3307',
    cvv: '819',
    network: 'mastercard',
    expiry: '03/27',
    status: 'active',
    isVirtual: true,
  },
  {
    id: 'card_003',
    label: 'Savings Card',
    last4: '9142',
    fullNumber: '6280 5501 3388 9142',
    cvv: '035',
    network: 'verve',
    expiry: '11/25',
    status: 'frozen',
    isVirtual: false,
  },
]

export const primaryCard: Card = mockCards[0]!
