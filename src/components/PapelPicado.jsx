import { useId } from 'react'
import { palette } from '../styles/palette'

const COLORS = [
  palette.rosaMexicano,
  palette.amarillo,
  palette.turquesa,
  palette.naranja,
  palette.morado,
  palette.azulCielo,
]

// Silueta de la banderita: rectángulo con orilla inferior en picos.
const TEETH = 6
const FLAG_PATH = (() => {
  let d = 'M0 0H60V62'
  for (let i = 0; i < TEETH; i++) {
    const x = 60 - i * 10
    d += `L${x - 5} 70L${x - 10} 62`
  }
  return `${d}Z`
})()

/** Recortes (en negro dentro de la máscara). Tres diseños propios que se alternan. */
function Cutouts({ variant }) {
  if (variant === 0) {
    // Flor de seis pétalos con rombos en las esquinas
    return (
      <>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse key={deg} cx="30" cy="21" rx="3.4" ry="6.5" transform={`rotate(${deg} 30 31)`} />
        ))}
        <circle cx="30" cy="31" r="3" fill="white" />
        {[
          [10, 12],
          [50, 12],
          [10, 52],
          [50, 52],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y - 4}l4 4-4 4-4-4z`} />
        ))}
      </>
    )
  }
  if (variant === 1) {
    // Rombo calado con punto central y hilera de círculos
    return (
      <>
        <path d="M30 12L46 32L30 52L14 32Z" />
        <path d="M30 20L39.5 32L30 44L20.5 32Z" fill="white" />
        <circle cx="30" cy="32" r="3.5" />
        {[10, 20, 30, 40, 50].map((x) => (
          <circle key={x} cx={x} cy="7" r="2" />
        ))}
      </>
    )
  }
  // Sol con rayos y triángulos en la orilla
  return (
    <>
      <circle cx="30" cy="31" r="7" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect key={deg} x="28.5" y="14" width="3" height="7" rx="1.5" transform={`rotate(${deg} 30 31)`} />
      ))}
      <path d="M4 4h8l-4 6zM48 4h8l-4 6zM4 56h8l-4-6zM48 56h8l-4-6z" />
    </>
  )
}

/**
 * Hilera de papel picado (SVG propio). Se mece suavemente;
 * la animación se apaga con prefers-reduced-motion.
 *
 * @param {boolean} inverted         Voltea la tira (banderitas hacia arriba), para el footer.
 * @param {string}  stringClassName  Color del cordón.
 */
export default function PapelPicado({ count = 26, inverted = false, className = '', stringClassName = 'bg-crema/80' }) {
  const uid = useId().replace(/[^\w-]/g, '')

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative overflow-hidden ${inverted ? 'rotate-180' : ''} ${className}`}
    >
      <div className={`absolute inset-x-0 top-0.5 h-0.5 ${stringClassName}`} />
      <ul className="flex justify-center gap-1.5 sm:gap-2.5">
        {Array.from({ length: count }, (_, i) => {
          const variant = i % 3
          const maskId = `${uid}-papel-${i}`
          return (
            <li
              key={i}
              className="w-11 shrink-0 origin-top animate-papel sm:w-14"
              style={{ animationDelay: `${((i * 5) % 9) * -0.5}s` }}
            >
              <svg viewBox="0 0 60 72" className="block w-full drop-shadow-[0_3px_2px_rgb(28_16_38/0.25)]">
                <defs>
                  <mask id={maskId}>
                    <path d={FLAG_PATH} fill="white" />
                    <g fill="black">
                      <Cutouts variant={variant} />
                    </g>
                  </mask>
                </defs>
                <path d={FLAG_PATH} fill={COLORS[i % COLORS.length]} fillOpacity="0.94" mask={`url(#${maskId})`} />
              </svg>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
