import { BookOpen, CupSoda, Flame, IceCreamCone, UtensilsCrossed } from 'lucide-react'
import { menuCategories, menuItems } from '../data/menu'
import { talavera, palette } from '../styles/palette'
import Button from './Button'
import SectionTitle from './SectionTitle'

const ICONS = { utensils: UtensilsCrossed, flame: Flame, cup: CupSoda, dessert: IceCreamCone }

const pattern = talavera({ base: 'none', esquinas: palette.crema, petalos: palette.crema, centro: palette.crema, rombos: palette.crema, opacidad: 0.35 })

function MenuCard({ item }) {
  const category = menuCategories[item.category]
  const Icon = ICONS[category.icon]

  return (
    <li>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_6px_0_0_rgb(74_44_29/0.12)] ring-1 ring-madera/10 transition-transform duration-200 hover:-translate-y-1">
        <div className={`relative grid h-36 place-items-center bg-linear-to-br ${category.accent}`}>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ backgroundImage: pattern, backgroundSize: '40px 40px' }}
          />
          <span className="relative grid size-16 place-items-center rounded-full bg-crema text-madera shadow-md transition-transform duration-200 group-hover:scale-110">
            <Icon aria-hidden="true" className="size-8" />
          </span>
          <span className="absolute right-3 bottom-3 rounded-full bg-noche/75 px-2.5 py-1 text-xs font-bold text-crema">
            Foto por reemplazar
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-5">
          <span className={`self-start rounded-full px-3 py-1 text-xs font-extrabold tracking-wider uppercase ${category.chip}`}>
            {category.label}
          </span>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-2xl leading-tight text-noche">{item.name}</h3>
            <p className="shrink-0 font-display text-2xl text-rosa-profundo">
              <span className="sr-only">Precio de ejemplo: </span>
              {item.price}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-madera">{item.description}</p>
        </div>
      </article>
    </li>
  )
}

export default function MenuPreview() {
  return (
    <section id="menu" aria-labelledby="menu-titulo" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionTitle
          id="menu-titulo"
          eyebrow="Menú"
          title="Una probadita del menú"
          subtitle="Vista previa con platillos y bebidas de ejemplo. Los nombres, descripciones y precios reales se agregarán después."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Button size="lg" variant="secondary" icon={BookOpen}>
            Ver menú completo
          </Button>
        </div>
      </div>
    </section>
  )
}
