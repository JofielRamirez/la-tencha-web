// Contenido de EJEMPLO para la vista previa del menú.
// Reemplazar nombres, descripciones y precios con la información real del cliente.

export const menuCategories = {
  platillos: { label: 'Platillos', chip: 'bg-rosa-profundo text-white', accent: 'from-rosa-mexicano to-naranja', icon: 'utensils' },
  antojitos: { label: 'Antojitos', chip: 'bg-naranja text-noche', accent: 'from-naranja to-amarillo', icon: 'flame' },
  bebidas: { label: 'Bebidas', chip: 'bg-turquesa text-noche', accent: 'from-turquesa to-azul-cielo', icon: 'cup' },
  postres: { label: 'Postres', chip: 'bg-morado text-white', accent: 'from-morado to-rosa-mexicano', icon: 'dessert' },
}

export const menuItems = [
  {
    id: 'platillo-1',
    category: 'platillos',
    name: 'Platillo de ejemplo 1',
    description: 'Descripción de ejemplo: ingredientes principales y forma de preparación.',
    price: '$000',
  },
  {
    id: 'antojito-1',
    category: 'antojitos',
    name: 'Antojito de ejemplo',
    description: 'Descripción de ejemplo: qué incluye la orden y cómo se acompaña.',
    price: '$000',
  },
  {
    id: 'bebida-1',
    category: 'bebidas',
    name: 'Bebida de ejemplo 1',
    description: 'Descripción de ejemplo: sabor, tamaño o presentación.',
    price: '$000',
  },
  {
    id: 'platillo-2',
    category: 'platillos',
    name: 'Platillo de ejemplo 2',
    description: 'Descripción de ejemplo: ingredientes principales y forma de preparación.',
    price: '$000',
  },
  {
    id: 'postre-1',
    category: 'postres',
    name: 'Postre de ejemplo',
    description: 'Descripción de ejemplo: ingredientes y presentación del postre.',
    price: '$000',
  },
  {
    id: 'bebida-2',
    category: 'bebidas',
    name: 'Bebida de ejemplo 2',
    description: 'Descripción de ejemplo: sabor, tamaño o presentación.',
    price: '$000',
  },
]
