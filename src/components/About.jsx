import { CalendarHeart, CupSoda, UtensilsCrossed } from 'lucide-react'
import ArchWindow from './ArchWindow'
import SectionTitle from './SectionTitle'

const HIGHLIGHTS = [
  { icon: UtensilsCrossed, title: 'Comida', text: 'Texto de ejemplo sobre la cocina.', color: 'bg-rosa-profundo text-white' },
  { icon: CupSoda, title: 'Bebidas', text: 'Texto de ejemplo sobre las bebidas.', color: 'bg-turquesa text-noche' },
  { icon: CalendarHeart, title: 'Eventos', text: 'Texto de ejemplo sobre los eventos.', color: 'bg-amarillo text-noche' },
]

export default function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="seccion bg-crema">
      <div className="contenedor grid items-center gap-[clamp(2.5rem,5vw,5rem)] md:grid-cols-[55fr_45fr]">
        <div className="flex flex-col gap-6">
          <SectionTitle
            id="nosotros-titulo"
            eyebrow="Nosotros"
            title="Nuestra historia"
            align="left"
            subtitle="Texto de ejemplo. Aquí va una introducción breve: quiénes están detrás de La Tencha y qué la hace especial."
          />
          <p className="leading-relaxed text-madera">
            Párrafo de ejemplo. Este espacio es para contar cómo empezó el lugar, de dónde viene el nombre y qué se
            puede esperar al visitarlo. El texto definitivo lo proporcionará el cliente.
          </p>

          <ul className="grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text, color }) => (
              <li key={title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-madera/10 sm:flex-col md:flex-row lg:flex-col">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-xl tracking-wide text-noche">{title}</span>
                  <span className="block text-sm text-madera">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-8 sm:px-12">
          <ArchWindow />
        </div>
      </div>
    </section>
  )
}
