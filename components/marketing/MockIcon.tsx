const PATHS = {
  send: 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z',
  receive: 'M12 4v12M6 10l6 6 6-6M5 20h14',
  topup: 'M12 5v14M5 12h14',
  history: 'M12 7v5l3 2M3 12a9 9 0 1 0 3-6.7M3 4v4h4',
  ride: 'M5 16v3M19 16v3M3 16v-4l2-6h14l2 6v4H3zM3 12h18',
  income: 'M12 5v14M5 12l7 7 7-7',
  shopping: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zM3 6h18M16 10a4 4 0 0 1-8 0',
  subscription: 'M23 4v6h-6M20.5 15a9 9 0 1 1-2.1-9.4L23 10',
} as const

export type MockIconName = keyof typeof PATHS

export default function MockIcon({
  name,
  color,
  size,
}: {
  name: MockIconName
  color: string
  size: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
