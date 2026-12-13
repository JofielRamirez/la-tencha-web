// Datos transcritos de la carta real de La Tencha (fotos del cliente, dic 2026).
// Verificar precios con el cliente antes de publicar.

export const negocio = {
  nombre: "La Tencha",
  giro: "Cocina Mexicana Contemporánea",
  ciudad: "Tecate, Baja California",
  lemas: [
    "Aquí se brindan buenos momentos",
    "Buena comida, mejores historias",
    "Tecate, tierra de buena gente y grandes brindis",
  ],
};

// Fotos reales disponibles en /public/img/fotos
export const fotos = {
  fachada: "/img/fotos/fachada.webp", // baja resolución (335x597): usar pequeña
  botana: "/img/fotos/botana-cazuela.webp",
  quesoFundido: "/img/fotos/queso-fundido-y-cerveza.webp",
  barra: "/img/fotos/barra-preparando-trago.webp",
  servicio: "/img/fotos/servicio-en-barra.webp",
  coctel: "/img/fotos/coctel-frutos-rojos.webp",
};

// Páginas de la carta completa (para visor / lightbox)
export const cartaCompleta = [
  { titulo: "Para compartir y barra fría", src: "/img/carta/01-para-compartir.webp" },
  { titulo: "Nuestras carnes", src: "/img/carta/02-nuestras-carnes.webp" },
  { titulo: "Favoritos y tacos", src: "/img/carta/03-favoritos-y-tacos.webp" },
  { titulo: "Tenchitos y postres", src: "/img/carta/04-tenchitos-y-postres.webp" },
  { titulo: "Coctelería de autor", src: "/img/carta/05-cocteleria.webp" },
  { titulo: "Cervezas y cantaritos", src: "/img/carta/06-cervezas-y-cantaritos.webp" },
];

// 6 destacados para la vista previa del menú
export const destacados = [
  { categoria: "Para compartir", nombre: "Queso fundido", descripcion: "Chorizo mexicano y rajas.", precio: 270, imagen: fotos.quesoFundido },
  { categoria: "Coctelería", nombre: "Corazón", descripcion: "Mezcal, frutos rojos y jamaica.", precio: 160, imagen: fotos.coctel },
  { categoria: "Favoritos", nombre: "Pulpito encabronado", descripcion: "Marinado en salsa macha y piña.", precio: 395, imagen: null },
  { categoria: "Barra fría", nombre: "Aguachile Tencha", descripcion: "Camarón en nuestra receta especial de chile, limón y pepino.", precio: 280, imagen: null },
  { categoria: "Carnes", nombre: "Molcajete Tencho", descripcion: "Sirloin de res, chorizo mexicano y tripitas de res, con guacamole, frijoles refritos y salsas de la casa.", precio: 690, imagen: null },
  { categoria: "Cantaritos", nombre: "Cantarito clásico", descripcion: "Tequila artesanal de la casa, cítricos y refresco de toronja.", precio: 180, imagen: null },
];

// Carta por categorías (opcional: tabs / filtros)
export const menu = [
  { categoria: "Para compartir", items: [
    { nombre: "Guacamole pork belly", descripcion: "Guacamole fresco acompañado de pork belly crujiente.", precio: 280 },
    { nombre: "Tripitas de res", descripcion: "Crujientes, doradas y llenas de sabor. Con salsa de la casa, limón y tortillas.", precio: 295 },
    { nombre: "Chicharrón de atún", descripcion: "Atún crujiente, salsa de la casa, aguacate y toques cítricos.", precio: 295 },
    { nombre: "Nachos Mexas", descripcion: "Totopos con frijoles, queso, pico de gallo, jalapeños y crema.", precio: 290 },
    { nombre: "Queso fundido", descripcion: "Chorizo mexicano y rajas.", precio: 270 },
  ]},
  { categoria: "Barra fría", items: [
    { nombre: "Aguachile Tencha", descripcion: "Camarón en receta especial de chile, limón y pepino.", precio: 280 },
    { nombre: "Aguachile tatemado", descripcion: "Camarón tatemado, chile y cítricos.", precio: 280 },
    { nombre: "Atún tropical", descripcion: "Atún fresco con mango.", precio: 260 },
    { nombre: "Ceviche especial", descripcion: "Camarón y pulpo con mezcla de cítricos y vegetales frescos.", precio: 340 },
  ]},
  { categoria: "Carnes", items: [
    { nombre: "Arrachera", descripcion: "Corte jugoso a la parrilla.", precio: 370 },
    { nombre: "Ribeye", descripcion: "Corte marmoleado.", precio: 460 },
    { nombre: "Molcajete Tencho", descripcion: "Sirloin, chorizo y tripitas con guacamole, frijoles y salsas.", precio: 690 },
    { nombre: "Parrillada La Tencha", descripcion: "Para 4 personas. Sirloin, arrachera y tripitas con guacamole, frijoles y salsas.", precio: 1800 },
  ]},
  { categoria: "Favoritos", items: [
    { nombre: "Burritos Tenchos", descripcion: "Marlín, queso, tocino y aguacate.", precio: 265 },
    { nombre: "Pulpito encabronado", descripcion: "Marinado en salsa macha y piña.", precio: 395 },
  ]},
  { categoria: "Para taquear", items: [
    { nombre: "Costra de marlín (1)", descripcion: "Marlín ahumado, queso y aguacate.", precio: 80 },
    { nombre: "Taco de camarón con chipotle / queso (1)", descripcion: "", precio: 100 },
    { nombre: "Taco de sirloin (1)", descripcion: "Aguacate y queso.", precio: 90 },
    { nombre: "Taco de pulpito encabronado (1)", descripcion: "Piña, pulpo y salsa macha.", precio: 110 },
  ]},
  { categoria: "Tenchitos (niños)", items: [
    { nombre: "Nuggets de pollo / papas", descripcion: "Nuggets de pollo con papas fritas.", precio: 130 },
  ]},
  { categoria: "Postres", items: [
    { nombre: "Flan de Palominas", descripcion: "Repostería artesanal Palominas.", precio: 150 },
    { nombre: "Las Norteñitas", descripcion: "Quesadillas de harina, glorias y cajeta.", precio: 130 },
    { nombre: "Plátano macho de la casa", descripcion: "", precio: 170 },
  ]},
  { categoria: "Coctelería de autor", items: [
    { nombre: "Corazón", descripcion: "Mezcal, frutos rojos y jamaica.", precio: 160 },
    { nombre: "Tapatía", descripcion: "Tequila, chile pasilla y toronja.", precio: 160 },
    { nombre: "Nopal", descripcion: "Mezcal, pepino y menta.", precio: 160 },
    { nombre: "Yaquesita", descripcion: "Bacanora, piña tatemada y chile ahumado.", precio: 160 },
    { nombre: "Coqueta", descripcion: "Mezcal, frutos rojos, naranja y cereza.", precio: 160 },
  ]},
  { categoria: "Cantaritos", items: [
    { nombre: "Cantarito clásico", descripcion: "Tequila artesanal de la casa, cítricos y refresco de toronja.", precio: 180 },
    { nombre: "Cantarito de mezcal", descripcion: "Mezcal oaxaqueño artesanal, cítricos y refresco de toronja.", precio: 180 },
    { nombre: "Cantarito Don Julio 70", descripcion: "Don Julio 70, cítricos y refresco de toronja.", precio: 250 },
  ]},
];
