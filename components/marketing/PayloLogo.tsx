import { MARK_PATHS, MARK_VIEWBOX } from '@/components/brand/mark'

interface PayloLogoProps {
  size?: number
  wordmark?: boolean
  className?: string
}

/** Takes its colour from the surrounding text. */
export default function PayloLogo({ size = 32, wordmark = true, className }: PayloLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      <svg
        width={size}
        height={size}
        viewBox={MARK_VIEWBOX}
        fill="currentColor"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        {MARK_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      {wordmark && (
        <span
          className="select-none font-semibold leading-none tracking-tight"
          style={{ fontSize: Math.round(size * 0.66) }}
          aria-hidden="true"
        >
          Paylio
        </span>
      )}
    </span>
  )
}
