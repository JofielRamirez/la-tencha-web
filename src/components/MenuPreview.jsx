import { useState } from 'react'
import { Beef, BookOpen, Citrus, Fish, Martini, Star, UtensilsCrossed } from 'lucide-react'
import { foto, paginasCarta } from '../data/imagenes'
import { categoriaEstilos, estiloPorDefecto, formatoPrecio } from '../data/menu'
import { destacados } from '../data/menuReal'
import { palette, talavera } from '../styles/palette'
import Button from './Button'
import SectionTitle from './SectionTitle'
import Visor from './Visor'

const ICONS = { utensils: UtensilsCrossed, martini: Martini, star: Star, fish: Fish, beef: Beef, citrus: Citrus }

const pattern = talavera({ base: 'none', esquinas: palette.crema, petalos: palette.crema, centro: palette.crema, rombos: palette.crema, opacidad: 0.35 })

function MenuCard({ item }) {
  const estilo = categoriaEstilos[item.categoria] ?? estiloPorDefecto
  const Icon = ICONS[estilo.icon]
  const imagen = item.imagen ? foto(item.imagen, item.nombre) : null

  return (
    <li>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl lg:flex-row bg-white shadow-[0_6px_0_0_rgb(74_44_29/0.12)] ring-1 ring-madera/10 transition-transform duration-200 hover:-translate-y-1">
        <div
          className={`relative grid h-[clamp(8rem,22vw,12rem)] shrink-0 place-items-center overflow-hidden border-b-4 bg-linear-to-br sm:h-[clamp(8rem,18vw,11rem)] lg:h-auto lg:min-h-[clamp(8.5rem,18vh,12rem)] lg:w-[34%] lg:border-r-4 lg:border-b-0 ${estilo.accent} ${estilo.border}`}
        >
          {imagen ? (
            <img
              src={imagen.src}
              alt={imagen.alt}
              width={imagen.width}
              height={imagen.height}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ objectPosition: imagen.objectPosition }}
            />
          ) : (
            <>
              <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: pattern, backgroundSize: '2.5rem 2.5rem' }} />
              <span className="relative grid size-[clamp(3rem,4vw,4rem)] place-items-center rounded-full bg-crema text-madera shadow-md transition-transform duration-200 group-hover:scale-110">
                <Icon aria-hidden="true" className="size-1/2" />
              </span>
            </>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1.5 p-[clamp(0.9rem,1.3vw,1.3rem)]">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <span className={`rounded-full px-3 py-1 text-eyebrow font-extrabold tracking-wider whitespace-nowrap uppercase ${estilo.chip}`}>
              {item.categoria}
            </span>
            <p className="shrink-0 font-display text-h3 text-rosa-profundo">{formatoPrecio(item.precio)}</p>
          </div>
          <h3 className="text-h3 text-noche">{item.nombre}</h3>
          <p className="text-small text-madera">{item.descripcion}</p>
        </div>
      </article>
    </li>
  )
}

export default function MenuPreview() {
  const [visorAbierto, setVisorAbierto] = useState(false)

  return (
    <section id="menu" aria-labelledby="menu-titulo" className="seccion bg-white">
      <div className="contenedor">
        <SectionTitle
          id="menu-titulo"
          eyebrow="Menú"
          title="Destacados de la carta"
        />

        <ul className="mt-[clamp(1.25rem,3vh,3rem)] grid gap-[clamp(1rem,2vw,1.75rem)] sm:grid-cols-2 lg:grid-cols-3">
          {destacados.map((item) => (
            <MenuCard key={item.nombre} item={item} />
          ))}
        </ul>

        <div className="mt-[clamp(1.25rem,3vh,3rem)] flex flex-col items-center justify-center gap-x-6 gap-y-3 sm:flex-row">
          <Button size="lg" variant="secondary" icon={BookOpen} onClick={() => setVisorAbierto(true)}>
            Ver carta completa
          </Button>
          <p className="text-small text-madera">Precios en pesos mexicanos (MXN).</p>
        </div>
      </div>

      {visorAbierto && (
        <Visor items={paginasCarta} label="Carta completa de La Tencha" onClose={() => setVisorAbierto(false)} />
      )}
    </section>
  )
}
