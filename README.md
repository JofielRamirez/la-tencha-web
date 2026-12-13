# La Tencha · sitio web

Propuesta visual del sitio de **La Tencha**, en Tecate, Baja California.

> **Estado: propuesta visual v0.1.** Es un sitio de una sola página para presentarlo al cliente.
> No tiene backend ni lógica de negocio: los botones muestran un aviso de "Próximamente" y todo
> el contenido (precios, horarios, dirección, eventos) es de ejemplo.

## Stack

- [Vite](https://vite.dev/) + React (JavaScript)
- [Tailwind CSS v4](https://tailwindcss.com/) (plugin `@tailwindcss/vite`)
- [lucide-react](https://lucide.dev/) para los íconos
- Google Fonts: **Lilita One** (títulos) y **Nunito** (texto)

## Cómo correrlo

Necesitas Node.js 20.19 o más reciente.

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # build de producción en dist/
npm run preview   # sirve el build localmente
```

## Estructura

```
public/
  favicon.svg         "T" en rosa mexicano
  img/                aquí va fachada.jpg (la pone el cliente)
src/
  components/         Navbar, Hero, About, MenuPreview, Gallery, Events, Contact, Footer
                      Button, SectionTitle, Toast (+ useToast), Logo, SocialIcons
                      PapelPicado, Foquitos, Talavera, ArchWindow (decorativos)
  data/               menu.js, events.js, gallery.js, navigation.js: contenido de ejemplo
  styles/index.css    Tailwind, tokens de color y fuentes, animaciones
  styles/palette.js   colores para SVG y patrón de talavera
  App.jsx             arma la página
```

## Identidad visual

| Token            | Color     | Uso                              |
| ---------------- | --------- | -------------------------------- |
| `rosa-mexicano`  | `#E0287D` | Color principal                  |
| `rosa-profundo`  | `#C41D6B` | Rosa para fondos con texto blanco pequeño y texto rosa sobre crema (contraste AA) |
| `morado`         | `#6B3FA0` | Acentos, botones secundarios     |
| `amarillo`       | `#F7C948` | Acentos (texto oscuro encima)    |
| `naranja`        | `#F28C28` | Acentos                          |
| `turquesa`       | `#1FB5A8` | Acentos (texto oscuro encima)    |
| `azul-cielo`     | `#7FD3F7` | Acentos                          |
| `madera`         | `#4A2C1D` | Texto y detalles cálidos         |
| `noche`          | `#1C1026` | Fondos oscuros, footer           |
| `crema`          | `#FFF6EA` | Fondos claros                    |

Los tokens están en `src/styles/index.css`, dentro de `@theme`, y se usan como clases de Tailwind
(`bg-rosa-mexicano`, `text-noche`, etc.). Los SVG decorativos toman los mismos colores de
`src/styles/palette.js`.

- **Tipografía:** Lilita One para títulos y Nunito para texto.
- **Logo:** se arma en texto (`Logo.jsx`), con cada letra de un color, como el letrero de la fachada.
- **Decorativos propios (SVG/CSS):** papel picado, franja de talavera, foquitos, ventana en arco con balcón.
- **Movimiento:** las animaciones se apagan cuando el sistema tiene activado `prefers-reduced-motion`.
- **Contraste:** sobre amarillo, naranja, turquesa y azul cielo el texto va en `noche`; el texto blanco
  pequeño va sobre `rosa-profundo` o `morado`.

## Comportamiento de la propuesta

- Los enlaces del navbar y del footer hacen scroll suave a su sección.
- Todos los botones (Reservar, Ver menú, Cómo llegar, WhatsApp, redes, etc.) muestran el toast
  "Próximamente 🌮". Es el comportamiento por defecto del componente `Button` cuando no recibe `onClick`.
- Si `public/img/fachada.jpg` no existe, el hero muestra un fondo rosa mexicano de respaldo.

## Pendientes de contenido real

- `public/img/fachada.jpg`: foto de la fachada para el hero
- Textos de Nosotros y subtítulo del hero
- Menú: nombres, descripciones, precios y categorías (`src/data/menu.js`)
- Galería: fotos reales y su texto alternativo (`src/data/gallery.js`)
- Eventos y promociones (`src/data/events.js`)
- Dirección exacta, horario y mapa embebido (`src/components/Contact.jsx`)
- Enlaces reales de WhatsApp, Facebook e Instagram
- Flujo real de reservaciones

## Subir el repositorio a GitHub (a mano)

Con la [CLI de GitHub](https://cli.github.com/):

```bash
gh auth login
gh repo create la-tencha-web --private --source=. --remote=origin --push
```

O sin la CLI: crea un repositorio privado vacío llamado `la-tencha-web` en github.com y luego:

```bash
git remote add origin https://github.com/<tu-usuario>/la-tencha-web.git
git push -u origin main
```
