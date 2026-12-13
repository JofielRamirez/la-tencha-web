import { useId } from 'react'
import { palette } from '../styles/palette'

/**
 * Serie de foquitos cálidos colgando de un cable, como los de la fachada.
 * Cada foco "parpadea" suavemente con un desfase distinto.
 */
export default function Foquitos({ count = 32, wire = palette.noche, className = '' }) {
  const uid = useId().replace(/[^\w-]/g, '')
  const glowId = `${uid}-glow`

  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="#FFE6A8" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#FFC94D" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFC94D" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <div className="flex justify-center">
        {Array.from({ length: count }, (_, i) => (
          <svg key={i} viewBox="0 0 64 40" className="h-10 w-16 shrink-0 overflow-visible">
            <path d="M0 3Q32 20 64 3" fill="none" stroke={wire} strokeWidth="1.6" />
            <rect x="29" y="9" width="6" height="6" rx="1" fill={wire} />
            <g className="animate-foco" style={{ animationDelay: `${((i * 7) % 11) * -0.29}s` }}>
              <circle cx="32" cy="22" r="14" fill={`url(#${glowId})`} />
              <ellipse cx="32" cy="21" rx="5" ry="6.5" fill={palette.foco} />
              <ellipse cx="30.5" cy="19" rx="1.6" ry="2.4" fill="#FFF6DD" />
            </g>
          </svg>
        ))}
      </div>
    </div>
  )
}
