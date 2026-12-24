import { Recipient } from '@/types'
import { toDemoDate } from './demo-dates'

export const mockRecipients: Recipient[] = [
  // Nigerian recipients
  {
    id: 'rec_001',
    name: 'Tunde Bakare',
    bankName: 'Harmattan Bank',
    accountNumber: '0234567891',
    avatarInitials: 'TB',
    recentTransfer: toDemoDate('2026-06-18'),
  },
  {
    id: 'rec_002',
    name: 'Amaka Eze',
    bankName: 'Palmwood Trust',
    accountNumber: '0345678912',
    avatarInitials: 'AE',
    recentTransfer: toDemoDate('2026-06-10'),
  },
  {
    id: 'rec_003',
    name: 'Chidi Obi',
    bankName: 'Lagoon Crest Bank',
    accountNumber: '3012345678',
    avatarInitials: 'CO',
    recentTransfer: toDemoDate('2026-05-29'),
  },
  {
    id: 'rec_004',
    name: 'Mama Chidi',
    bankName: 'Zumarock Bank',
    accountNumber: '2098765432',
    avatarInitials: 'MC',
    recentTransfer: toDemoDate('2026-06-13'),
  },
  {
    id: 'rec_005',
    name: 'Folake Adeyemi',
    bankName: 'Adirefield Bank',
    accountNumber: '0056781234',
    avatarInitials: 'FA',
    recentTransfer: toDemoDate('2026-05-15'),
  },
  {
    id: 'rec_006',
    name: 'Emeka Nwosu',
    bankName: 'Sunbird Digital',
    accountNumber: '1234509876',
    avatarInitials: 'EN',
    recentTransfer: toDemoDate('2026-04-30'),
  },
  {
    id: 'rec_007',
    name: 'Sola Williams',
    bankName: 'Sunbird Digital',
    accountNumber: '9012345678',
    avatarInitials: 'SW',
  },
  {
    id: 'rec_008',
    name: 'Bola Adewale',
    bankName: 'Harmattan Bank',
    accountNumber: '8023456789',
    avatarInitials: 'BA',
  },
  // US recipients
  {
    id: 'rec_us_001',
    name: 'James Carter',
    bankName: 'Cedar Hollow Bank',
    accountNumber: '4501239870',
    avatarInitials: 'JC',
  },
  {
    id: 'rec_us_002',
    name: 'Ashley Monroe',
    bankName: 'Blue Mesa Bank',
    accountNumber: '5512348901',
    avatarInitials: 'AM',
  },
  {
    id: 'rec_us_003',
    name: 'Derek Walsh',
    bankName: 'Prairie Lantern Bank',
    accountNumber: '6623450912',
    avatarInitials: 'DW',
  },
  {
    id: 'rec_us_004',
    name: 'Priya Nair',
    bankName: 'Copper Finch Bank',
    accountNumber: '7734561023',
    avatarInitials: 'PN',
  },
  // UK recipients
  {
    id: 'rec_uk_001',
    name: 'Oliver Hughes',
    bankName: 'Wrenfield Bank',
    accountNumber: '8845672134',
    avatarInitials: 'OH',
  },
  {
    id: 'rec_uk_002',
    name: 'Sophie Clarke',
    bankName: 'Marlowgate Bank',
    accountNumber: '9956783245',
    avatarInitials: 'SC',
  },
  {
    id: 'rec_uk_003',
    name: 'Liam Bennett',
    bankName: 'Foxglove Digital',
    accountNumber: '1067894356',
    avatarInitials: 'LB',
  },
  {
    id: 'rec_uk_004',
    name: 'Emma Lawson',
    bankName: 'Thistlethorne Bank',
    accountNumber: '2178905467',
    avatarInitials: 'EL',
  },
  // EU recipients
  {
    id: 'rec_eu_001',
    name: 'Lucas Müller',
    bankName: 'Lindenhof Bank',
    accountNumber: '3289016578',
    avatarInitials: 'LM',
  },
  {
    id: 'rec_eu_002',
    name: 'Isabella Rossi',
    bankName: 'Brisemar Bank',
    accountNumber: '4390127689',
    avatarInitials: 'IR',
  },
  {
    id: 'rec_eu_003',
    name: 'Thomas Dupont',
    bankName: 'Alpenquell Bank',
    accountNumber: '5401238790',
    avatarInitials: 'TD',
  },
  {
    id: 'rec_eu_004',
    name: 'Ana Garcia',
    bankName: 'Solvento Bank',
    accountNumber: '6512349801',
    avatarInitials: 'AG',
  },
]

export const recentRecipients = mockRecipients.filter((r) => r.recentTransfer)
