import { CalendarHeart, CupSoda, UtensilsCrossed } from 'lucide-react'
import { alts, medidas } from '../data/imagenes'
import { fotos, negocio } from '../data/menuReal'
import ArchWindow from './ArchWindow'
import SectionTitle from './SectionTitle'

// Textos breves basados en la carta real
const HIGHLIGHTS = [
  {
    icon: UtensilsCrossed,
    title: 'Comida',
    text: 'Cocina mexicana contemporánea: para compartir, barra fría, carnes y tacos.',
    color: 'bg-rosa-profundo text-white',
  },
  {
    icon: CupSoda,
    title: 'Bebidas',
    text: 'Coctelería de autor con mezcal, tequila y bacanora, y cantaritos.',
    color: 'bg-turquesa text-noche',
  },
  {
    icon: CalendarHeart,
    title: 'Eventos',
    text: `Buenos momentos: “${negocio.lemas[2]}”.`,
    color: 'bg-amarillo text-noche',
  },
]

export default function About() {
  const [width, height] = medidas[fotos.servicio]

  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="seccion bg-crema">
      <div className="contenedor grid items-center gap-[clamp(2.5rem,5vw,5rem)] md:grid-cols-[55fr_45fr]">
        <div className="flex flex-col gap-[clamp(1rem,2.5vh,1.75rem)]">
          <SectionTitle
            id="nosotros-titulo"
            eyebrow="Nosotros"
            title={negocio.giro}
            align="left"
            subtitle={`${negocio.lemas[1]}. Desde ${negocio.ciudad}.`}
          />
          <p className="max-w-[60ch] text-madera">
            <strong className="font-bold">Historia por confirmar:</strong> aquí irá cómo nació La Tencha, de dónde
            viene su nombre y quién está detrás. El texto definitivo lo proporcionará el cliente.
          </p>

          <ul className="grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text, color }) => (
              <li
                key={title}
                className="flex items-start gap-3 rounded-2xl bg-white p-[clamp(0.85rem,1.2vw,1.1rem)] shadow-sm ring-1 ring-madera/10 sm:flex-col md:flex-row lg:flex-col"
              >
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-h3 tracking-wide text-noche">{title}</span>
                  <span className="mt-1 block text-small text-madera">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-[12%]">
          <ArchWindow
            src={fotos.servicio}
            alt={alts[fotos.servicio]}
            width={width}
            height={height}
            objectPosition="46% 50%"
          />
        </div>
      </div>
    </section>
  )
}
