// Estilos visuales por categoría de la carta (colores de la paleta e ícono).
// El contenido real del menú vive en menuReal.js.

export const categoriaEstilos = {
  'Para compartir': { chip: 'bg-rosa-profundo text-white', accent: 'from-rosa-mexicano to-naranja', border: 'border-rosa-mexicano', icon: 'utensils' },
  Coctelería: { chip: 'bg-morado text-white', accent: 'from-morado to-rosa-mexicano', border: 'border-morado', icon: 'martini' },
  Favoritos: { chip: 'bg-naranja text-noche', accent: 'from-naranja to-amarillo', border: 'border-naranja', icon: 'star' },
  'Barra fría': { chip: 'bg-turquesa text-noche', accent: 'from-turquesa to-azul-cielo', border: 'border-turquesa', icon: 'fish' },
  Carnes: { chip: 'bg-madera text-crema', accent: 'from-madera to-naranja', border: 'border-madera', icon: 'beef' },
  Cantaritos: { chip: 'bg-amarillo text-noche', accent: 'from-amarillo to-naranja', border: 'border-amarillo', icon: 'citrus' },
}

export const estiloPorDefecto = {
  chip: 'bg-noche text-crema',
  accent: 'from-rosa-mexicano to-morado',
  border: 'border-rosa-mexicano',
  icon: 'utensils',
}

const pesos = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

/** 270 → "$270" (pesos mexicanos, sin decimales) */
export const formatoPrecio = (precio) => pesos.format(precio)
