import { OWN_BANK } from '@/lib/bank'

// Every bank here is invented for the demo.
export const DEMO_BANKS: { group: string; banks: string[] }[] = [
  {
    group: 'Nigeria',
    banks: [
      OWN_BANK,
      'Adirefield Bank',
      'Harmattan Bank',
      'Lagoon Crest Bank',
      'Palmwood Trust',
      'Sunbird Digital',
      'Zumarock Bank',
    ],
  },
  {
    group: 'United States',
    banks: ['Blue Mesa Bank', 'Cedar Hollow Bank', 'Copper Finch Bank', 'Prairie Lantern Bank'],
  },
  {
    group: 'United Kingdom',
    banks: ['Foxglove Digital', 'Marlowgate Bank', 'Thistlethorne Bank', 'Wrenfield Bank'],
  },
  {
    group: 'Europe',
    banks: ['Alpenquell Bank', 'Brisemar Bank', 'Lindenhof Bank', 'Solvento Bank'],
  },
]
