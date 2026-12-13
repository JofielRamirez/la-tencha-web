import { CalendarDays, Info, Music, PartyPopper, Tag } from 'lucide-react'
import { events } from '../data/events'
import { palette, talavera } from '../styles/palette'
import Button from './Button'
import SectionTitle from './SectionTitle'

const ICONS = { music: Music, tag: Tag, party: PartyPopper }
const TILTS = ['sm:-rotate-2', 'sm:rotate-1', 'sm:-rotate-1']

const pattern = talavera({ base: 'none', esquinas: palette.crema, petalos: palette.amarillo, centro: palette.crema, rombos: palette.crema, opacidad: 0.12 })

/** Tarjeta de fecha con estilo de carta de lotería: número, imagen central y nombre abajo. */
function LoteriaCard({ event, index }) {
  const Icon = ICONS[event.icon] ?? CalendarDays

  return (
    // En tablet (2 columnas) la última carta impar se centra
    <li className="sm:odd:last:col-span-2 sm:odd:last:mx-auto sm:odd:last:w-[calc(50%-1rem)] lg:odd:last:col-span-1 lg:odd:last:mx-0 lg:odd:last:w-auto">
      <article
        className={`on-light flex h-full flex-col rounded-2xl bg-crema p-3 text-noche shadow-[0_10px_0_0_rgb(28_16_38/0.35)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${TILTS[index % TILTS.length]}`}
      >
        <div className="flex flex-col rounded-xl border-[3px] border-noche bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-h3 leading-none">{event.number}</span>
            <span className="rounded-full bg-noche px-2.5 py-0.5 text-eyebrow font-extrabold tracking-widest text-crema uppercase">
              {event.type}
            </span>
          </div>

          <p
            className={`relative mt-3 flex aspect-[2/1] flex-col items-center justify-center rounded-lg border-2 border-noche ${event.color}`}
          >
            <Icon aria-hidden="true" className="absolute top-2.5 left-2.5 size-5" />
            <Icon aria-hidden="true" className="absolute right-2.5 bottom-2.5 size-5 rotate-180" />
            <span className="sr-only">Fecha de ejemplo: </span>
            <span className="font-display text-display">{event.day}</span>
            <span className="font-display text-h3 tracking-widest uppercase">{event.month}</span>
            <span className="text-small font-bold">{event.weekday}</span>
          </p>

          <h3 className="mt-3 rounded-md border-2 border-noche py-[0.4em] text-center text-h3 tracking-wider uppercase">
            {event.title}
          </h3>
        </div>

        <p className="mt-3 flex-1 px-1 text-small text-madera">{event.description}</p>
        <Button variant="outline" size="sm" icon={Info} className="mt-3 self-start text-noche">
          Más información
        </Button>
      </article>
    </li>
  )
}

export default function Events() {
  return (
    <section
      id="eventos"
      aria-labelledby="eventos-titulo"
      className="on-dark seccion relative bg-rosa-profundo"
      style={{ backgroundImage: pattern, backgroundSize: '64px 64px' }}
    >
      <div className="contenedor">
        <SectionTitle
          id="eventos-titulo"
          tone="dark"
          eyebrow="Eventos y promos"
          title="¡Échale un ojo al calendario!"
          subtitle="Fechas, eventos y promociones de ejemplo, presentados como cartas de lotería."
        />

        <ul className="mt-[clamp(2rem,5vh,3.5rem)] grid gap-[clamp(1.5rem,2.5vw,2.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, i) => (
            <LoteriaCard key={event.id} event={event} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
