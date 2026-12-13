import { ImageIcon } from 'lucide-react'
import { palette } from '../styles/palette'

/** Barandal de herrería negra con volutas (SVG propio). */
function Balcon() {
  const bars = Array.from({ length: 20 }, (_, i) => 12 + i * 15.6)
  return (
    <svg viewBox="0 0 320 64" className="relative z-10 -mt-3 block w-[112%] -translate-x-[5.35%]" aria-hidden="true">
      <g fill={palette.noche}>
        <rect x="0" y="0" width="320" height="7" rx="3.5" />
        <rect x="4" y="54" width="312" height="6" rx="3" />
        {bars.map((x) => (
          <rect key={x} x={x - 1.5} y="6" width="3" height="50" />
        ))}
      </g>
      <g fill="none" stroke={palette.noche} strokeWidth="2.4" strokeLinecap="round">
        {bars.slice(0, -1).map((x, i) =>
          i % 2 === 0 ? (
            <path key={x} d={`M${x} 22c7.8 0 7.8 10 0 10M${x + 15.6} 32c-7.8 0-7.8 10 0 10`} />
          ) : (
            <circle key={x} cx={x + 7.8} cy="31" r="4.2" />
          ),
        )}
      </g>
    </svg>
  )
}

/** Macetón de barro con planta estilizada. */
function Maceton({ className = '' }) {
  return (
    <svg viewBox="0 0 60 80" className={className} aria-hidden="true">
      <g fill={palette.turquesa}>
        <path d="M30 40C22 26 22 12 30 2c8 10 8 24 0 38z" />
        <path d="M29 42C16 36 9 26 8 14c12 3 19 13 21 28z" />
        <path d="M31 42c13-6 20-16 21-28-12 3-19 13-21 28z" />
      </g>
      <path d="M8 40h44l-6 38H14z" fill={palette.naranja} />
      <rect x="5" y="38" width="50" height="9" rx="2" fill={palette.madera} />
      <path d="M16 58h28M18 66h24" stroke={palette.amarillo} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Tarjeta con forma de ventana en arco, como las de la fachada,
 * con balcón de herrería y macetones. El vidrio es un espacio para foto.
 */
export default function ArchWindow() {
  return (
    <figure className="relative mx-auto w-full max-w-[20rem] sm:max-w-sm">
      <div className="rounded-t-full bg-rosa-mexicano p-3 shadow-[0_24px_50px_-20px_rgb(74_44_29/0.6)] sm:p-4">
        <div className="rounded-t-full bg-madera p-2.5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-linear-to-b from-azul-cielo via-amarillo to-naranja">
            {/* Marco de madera: parteluces */}
            <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 bg-madera" />
            <span aria-hidden="true" className="absolute inset-x-0 top-[42%] h-2.5 bg-madera" />
            <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgb(255_246_234/0.55),transparent_60%)]" />

            <div className="absolute inset-x-4 bottom-8 flex flex-col items-center gap-1 rounded-2xl bg-crema/90 px-3 py-3 text-center text-madera shadow-md">
              <ImageIcon aria-hidden="true" className="size-6" />
              <span className="text-sm font-extrabold">Foto de ejemplo</span>
              <span className="text-xs font-semibold">Interior o ventana · por reemplazar</span>
            </div>
          </div>
        </div>
      </div>
      <Balcon />
      <Maceton className="absolute -bottom-2 -left-8 w-14 sm:-left-12 sm:w-16" />
      <Maceton className="absolute -right-8 -bottom-2 w-14 sm:-right-12 sm:w-16" />
      <figcaption className="sr-only">Espacio reservado para una foto de La Tencha, enmarcado como ventana en arco.</figcaption>
    </figure>
  )
}
