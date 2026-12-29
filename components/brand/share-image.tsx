import { ImageResponse } from 'next/og'
import { MARK_PATHS, MARK_VIEWBOX } from './mark'

export const SHARE_SIZE = { width: 1200, height: 630 }

/** The picture shown when a Paylio link is shared. */
export function shareImage(title: string) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        color: '#0b1e3d',
        backgroundImage: 'linear-gradient(#8fd0ca, #cfe9e0 52%, #fce6c2)',
      }}
    >
      <div
        style={{ display: 'flex', alignItems: 'center', fontSize: 48, letterSpacing: '-0.03em' }}
      >
        <svg width="72" height="72" viewBox={MARK_VIEWBOX} fill="#0b1e3d">
          {MARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <span style={{ marginLeft: 18 }}>Paylio</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: title.length > 30 ? 84 : 112,
            lineHeight: 1,
            letterSpacing: '-0.045em',
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 28, fontSize: 30 }}>
          A portfolio banking demo by Apex Code Studio
        </div>
      </div>
    </div>,
    SHARE_SIZE
  )
}
