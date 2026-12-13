import { useState } from 'react'
import { MapPin, UtensilsCrossed } from 'lucide-react'
import { palette, talavera } from '../styles/palette'
import Button from './Button'
import Foquitos from './Foquitos'
import Logo from './Logo'
import PapelPicado from './PapelPicado'

const FACHADA = '/img/fachada.jpg'

export default function Hero() {
  // Si todavía no existe la foto, se queda el fondo de respaldo en rosa mexicano
  const [hasPhoto, setHasPhoto] = useState(true)

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-rosa-mexicano text-crema"
    >
      {/* Fondo de respaldo: rosa de la fachada con azulejo tenue */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 opacity-25"
        style={{
          backgroundImage: talavera({ base: 'none', esquinas: palette.crema, petalos: palette.amarillo, centro: palette.crema, rombos: palette.morado }),
          backgroundSize: '72px 72px',
        }}
      />
      {hasPhoto && (
        <img
          src={FACHADA}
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

      <PapelPicado className="mt-16 lg:mt-20" />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-8 pb-28 text-center sm:px-6">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-noche/60 px-4 py-1.5 text-sm font-bold tracking-wide ring-1 ring-crema/30 backdrop-blur-sm">
          <MapPin aria-hidden="true" className="size-4 text-amarillo" />
          Tecate, Baja California
        </p>

        <h1 id="inicio-titulo" className="drop-shadow-[0_6px_18px_rgb(28_16_38/0.55)]">
          <Logo className="text-[clamp(3.75rem,17vw,9.5rem)]" />
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-crema sm:text-xl">
          Subtítulo de ejemplo: aquí va una frase corta que cuente qué es La Tencha y por qué vale la pena
          visitarla.
        </p>

        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Button size="lg" icon={UtensilsCrossed}>
            Ver menú
          </Button>
          <Button size="lg" variant="outline" icon={MapPin} className="text-crema">
            Cómo llegar
          </Button>
        </div>
      </div>

      <Foquitos wire={palette.crema} className="absolute inset-x-0 bottom-3 opacity-95" />
    </section>
  )
}
