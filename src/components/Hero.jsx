import { useState } from 'react'
import { MapPin, UtensilsCrossed } from 'lucide-react'
import { negocio } from '../data/menuReal'
import { palette, talavera } from '../styles/palette'
import Button from './Button'
import Foquitos from './Foquitos'
import Logo from './Logo'
import PapelPicado from './PapelPicado'

// Foto de fondo en alta resolución (pendiente). Mientras no exista se usa el fondo rosa de respaldo.
const FACHADA_HERO = '/img/fachada.jpg'

export default function Hero() {
  const [hasPhoto, setHasPhoto] = useState(true)
  const [lema] = negocio.lemas

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      // Mide exactamente el alto de la ventana: navbar, papel picado, contenido y foquitos en una columna flex
      className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-rosa-mexicano pt-16 text-crema lg:pt-20"
    >
      {/* Fondo de respaldo: rosa de la fachada con azulejo tenue */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 opacity-25"
        style={{
          backgroundImage: talavera({ base: 'none', esquinas: palette.crema, petalos: palette.amarillo, centro: palette.crema, rombos: palette.morado }),
          backgroundSize: '4.5rem 4.5rem',
        }}
      />
      {hasPhoto && (
        <img
          src={FACHADA_HERO}
          alt="Fachada de La Tencha en Tecate: muro rosa mexicano con letrero de colores, ventanas en arco y balcón de herrería"
          className="absolute inset-0 -z-10 size-full object-cover"
          fetchPriority="high"
          onError={() => setHasPhoto(false)}
        />
      )}
      {/* Overlay oscuro para asegurar el contraste del texto */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-linear-to-b ${
          hasPhoto ? 'from-noche/75 via-noche/45 to-noche/85' : 'from-noche/55 via-noche/25 to-noche/70'
        }`}
      />

      <PapelPicado className="shrink-0" />

      <div className="contenedor flex flex-1 flex-col items-center justify-center gap-[clamp(1rem,3vh,2rem)] py-[clamp(1rem,3vh,2.5rem)] text-center">
        <div className="flex flex-col items-center gap-[clamp(0.75rem,2vh,1.5rem)]">
          <h1 id="inicio-titulo" className="drop-shadow-[0_6px_18px_rgb(28_16_38/0.55)]">
            <Logo className="text-hero" />
          </h1>

          {/* Eslogan: línea fina en tipografía de texto */}
          <p className="flex flex-col items-center gap-x-[0.9em] gap-y-1 text-small font-semibold tracking-[0.28em] text-crema uppercase sm:flex-row sm:text-btn">
            <span>{negocio.giro}</span>
            <span aria-hidden="true" className="hidden text-amarillo sm:inline">
              ·
            </span>
            <span>Tecate, B.C.</span>
          </p>
        </div>

        <p className="font-display text-h3 tracking-wide text-amarillo">“{lema}”</p>

        <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Button size="lg" icon={UtensilsCrossed} href="#menu">
            Ver menú
          </Button>
          <Button size="lg" variant="outline" icon={MapPin} className="text-crema">
            Cómo llegar
          </Button>
        </div>
      </div>

      <Foquitos wire={palette.crema} className="mb-2 shrink-0 opacity-95" />
    </section>
  )
}
