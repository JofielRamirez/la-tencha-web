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
 * con balcón de herrería y macetones. El vidrio muestra una foto real.
 * El ancho se limita también por el alto de la ventana para que la sección quepa en pantalla.
 */
export default function ArchWindow({ src, alt, width, height, objectPosition = '50% 50%' }) {
  return (
    <figure className="relative mx-auto w-[min(100%,26rem,44svh)]">
      <div className="rounded-t-full bg-rosa-mexicano p-[clamp(0.6rem,1.2vw,1rem)] shadow-[0_24px_50px_-20px_rgb(74_44_29/0.6)]">
        <div className="rounded-t-full bg-madera p-[clamp(0.4rem,0.8vw,0.65rem)]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-noche">
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
              style={{ objectPosition }}
            />
            {/* Brillo cálido en el vidrio, sutil */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgb(255_246_234/0.18),transparent_45%)] shadow-[inset_0_0_2.5rem_rgb(28_16_38/0.55)]"
            />
          </div>
        </div>
      </div>
      <Balcon />
      <Maceton className="absolute -bottom-2 -left-[12%] w-[18%]" />
      <Maceton className="absolute -right-[12%] -bottom-2 w-[18%]" />
    </figure>
  )
}
