// Medidas naturales (ancho × alto en px) y textos alternativos de las imágenes del cliente.
// Las medidas evitan saltos de layout y permiten que el visor nunca amplíe una imagen
// más allá de su tamaño real.
import { cartaCompleta, fotos } from './menuReal'

export const medidas = {
  [fotos.fachada]: [335, 597],
  [fotos.botana]: [925, 1600],
  [fotos.quesoFundido]: [911, 1599],
  [fotos.barra]: [921, 1600],
  [fotos.servicio]: [1599, 1307],
  [fotos.coctel]: [960, 1600],
  '/img/carta/01-para-compartir.webp': [728, 1018],
  '/img/carta/02-nuestras-carnes.webp': [724, 965],
  '/img/carta/03-favoritos-y-tacos.webp': [728, 931],
  '/img/carta/04-tenchitos-y-postres.webp': [728, 980],
  '/img/carta/05-cocteleria.webp': [727, 953],
  '/img/carta/06-cervezas-y-cantaritos.webp': [730, 973],
}

export const alts = {
  [fotos.fachada]:
    'Fachada nocturna de La Tencha: muro rosa mexicano con el letrero de letras de colores, ventanas en arco, balcón de herrería y series de focos',
  [fotos.botana]: 'Botana en cazuela de barro con chicharrón, rodajas de pepino y cebolla morada bañados en salsa',
  [fotos.quesoFundido]: 'Queso fundido con chorizo en sartén de hierro, con el queso estirándose, junto a cervezas',
  [fotos.barra]: 'Bartender preparando un trago en la barra de La Tencha',
  [fotos.servicio]: 'Servicio en la barra de La Tencha: una cazuela de barro recién servida sobre la barra de madera',
  [fotos.coctel]: 'Coctel de frutos rojos con hielo y hierbabuena en un vaso de cristal labrado',
}

// Páginas de la carta listas para el visor
export const paginasCarta = cartaCompleta.map((pagina, i) => ({
  src: pagina.src,
  titulo: pagina.titulo,
  alt: `Carta de La Tencha, página ${i + 1} de ${cartaCompleta.length}: ${pagina.titulo}`,
  width: medidas[pagina.src][0],
  height: medidas[pagina.src][1],
}))

// Encuadre (object-position) de cada foto cuando se recorta en una celda o tarjeta,
// para que se vea el plato o el trago y no un fondo vacío.
export const encuadres = {
  [fotos.fachada]: '50% 42%',
  [fotos.botana]: '50% 68%',
  [fotos.quesoFundido]: '62% 80%',
  [fotos.barra]: '60% 66%',
  [fotos.servicio]: '46% 58%',
  [fotos.coctel]: '48% 58%',
}

// Datos completos de una foto para <img> y para el visor
export function foto(src, titulo) {
  const [width, height] = medidas[src]
  return { src, titulo, alt: alts[src], width, height, objectPosition: encuadres[src] }
}
