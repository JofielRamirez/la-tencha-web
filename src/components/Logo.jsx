const LETTER_COLORS = ['text-amarillo', 'text-morado', 'text-naranja', 'text-azul-cielo', 'text-turquesa']
const TILT = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2', 'rotate-1']

/**
 * Logo en texto: cada letra de un color, como el letrero de la fachada.
 * @param {'light'|'dark'} background  Fondo sobre el que va (cambia el color del contorno).
 */
export default function Logo({ className = 'text-3xl', background = 'dark' }) {
  const borde = background === 'dark' ? 'var(--color-crema)' : 'var(--color-noche)'
  let colorIndex = 0

  return (
    <span className={`inline-flex items-baseline leading-none whitespace-nowrap ${className}`}>
      <span className="sr-only">La Tencha</span>
      <span aria-hidden="true" className="letrero inline-flex" style={{ '--letrero-borde': borde }}>
        {[...'La Tencha'].map((char, i) => {
          if (char === ' ') return <span key={i} className="w-[0.3em]" />
          const color = LETTER_COLORS[colorIndex % LETTER_COLORS.length]
          colorIndex++
          return (
            <span key={i} className={`inline-block ${color} ${TILT[i % TILT.length]}`}>
              {char}
            </span>
          )
        })}
      </span>
    </span>
  )
}
