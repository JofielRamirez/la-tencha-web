import { useState } from 'react'
import { Expand } from 'lucide-react'
import { galleryItems } from '../data/gallery'
import { foto } from '../data/imagenes'
import SectionTitle from './SectionTitle'
import Visor from './Visor'

const fotosGaleria = galleryItems.map((item) => ({ ...item, ...foto(item.src, item.label) }))

function GalleryTile({ item, onOpen }) {
  return (
    <li className={item.span}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ver foto en grande: ${item.label}`}
        className={`group relative block size-full cursor-zoom-in overflow-hidden rounded-[1.75rem] border-4 bg-noche shadow-[0_14px_30px_-14px_rgb(74_44_29/0.55)] ${item.border}`}
      >
        <img
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
          style={{ objectPosition: item.objectPosition }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-noche/90 via-noche/45 to-transparent"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-[clamp(0.75rem,1.4vw,1.25rem)] text-left text-crema"
        >
          <span className="font-display text-h3 tracking-wide">{item.label}</span>
          <Expand className="size-5 shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
        </span>
      </button>
    </li>
  )
}

export default function Gallery() {
  const [abierta, setAbierta] = useState(null)

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="seccion bg-crema">
      <div className="contenedor">
        <SectionTitle
          id="galeria-titulo"
          eyebrow="Galería"
          title="Así se vive La Tencha"
          subtitle="Haz clic en una foto para verla en grande."
        />

        <ul className="mt-[clamp(1.25rem,3vh,3rem)] grid w-full grid-flow-dense auto-rows-[clamp(8rem,min(15vw,26vh),17rem)] grid-cols-2 gap-[clamp(0.6rem,1.2vw,1rem)] md:grid-cols-4 xl:grid-cols-6">
          {fotosGaleria.map((item, i) => (
            <GalleryTile key={item.id} item={item} onOpen={() => setAbierta(i)} />
          ))}
        </ul>
      </div>

      {abierta !== null && (
        <Visor items={fotosGaleria} startIndex={abierta} label="Galería de fotos de La Tencha" onClose={() => setAbierta(null)} />
      )}
    </section>
  )
}
