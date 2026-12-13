// Mosaico de la galería con las fotos reales del cliente.
// `span` define el tamaño de cada celda (en 2, 4 y 6 columnas se acomodan sin huecos
// gracias a grid-auto-flow: dense). Las celdas altas van con fotos verticales.
import { fotos } from './menuReal'

export const galleryItems = [
  { id: 'detalles', label: 'Detalles', src: fotos.servicio, span: 'col-span-2 row-span-2', border: 'border-rosa-mexicano' },
  // La fachada es de baja resolución: va en una celda angosta para no ampliarla de más
  { id: 'fachada', label: 'Fachada', src: fotos.fachada, span: 'row-span-2', border: 'border-amarillo' },
  { id: 'bebidas', label: 'Bebidas', src: fotos.coctel, span: 'row-span-2', border: 'border-turquesa' },
  { id: 'platillos', label: 'Platillos', src: fotos.botana, span: 'col-span-2', border: 'border-naranja' },
  { id: 'eventos', label: 'Eventos', src: fotos.quesoFundido, span: '', border: 'border-morado' },
  { id: 'barra', label: 'Barra', src: fotos.barra, span: '', border: 'border-azul-cielo' },
]
