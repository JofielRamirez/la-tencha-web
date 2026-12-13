import { Camera, CupSoda, Flower2, Lamp, Music, Store, UtensilsCrossed } from 'lucide-react'
import { galleryItems } from '../data/gallery'
import { palette, talavera } from '../styles/palette'
import SectionTitle from './SectionTitle'

const ICONS = { store: Store, lamp: Lamp, utensils: UtensilsCrossed, cup: CupSoda, music: Music, flower: Flower2 }

const pattern = talavera({ base: 'none', esquinas: palette.crema, petalos: palette.crema, centro: palette.crema, rombos: palette.crema, opacidad: 0.22 })

function GalleryTile({ item }) {
  const Icon = ICONS[item.icon] ?? Camera

  // Cuando haya foto real, se muestra la imagen en lugar del espacio de color
  if (item.src) {
    return (
      <li className={`overflow-hidden rounded-3xl ${item.span}`}>
        <img src={item.src} alt={item.alt} loading="lazy" className="size-full object-cover" />
      </li>
    )
  }

  return (
    <li className={`group relative overflow-hidden rounded-3xl ${item.color} ${item.span}`}>
      <div
        role="img"
        aria-label={`Espacio para foto: ${item.label} (por reemplazar)`}
        className="flex size-full flex-col items-center justify-center gap-2 p-4 text-center"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: pattern, backgroundSize: '44px 44px' }}
        />
        <Icon aria-hidden="true" className="relative size-9 transition-transform duration-300 group-hover:-rotate-6 sm:size-11" />
        <span aria-hidden="true" className="relative font-display text-xl tracking-wide sm:text-2xl">
          {item.label}
        </span>
        <span aria-hidden="true" className="relative inline-flex items-center gap-1 rounded-full bg-noche/75 px-2.5 py-1 text-xs font-bold whitespace-nowrap text-crema">
          <Camera className="size-3.5" />
          Foto por reemplazar
        </span>
      </div>
    </li>
  )
}

export default function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="bg-crema py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionTitle
          id="galeria-titulo"
          eyebrow="Galería"
          title="Así se vive La Tencha"
          subtitle="Espacios listos para las fotos del lugar, la comida y los eventos."
        />

        <ul className="mt-12 grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 md:grid-cols-4 lg:auto-rows-[13rem]">
          {galleryItems.map((item) => (
            <GalleryTile key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  )
}
