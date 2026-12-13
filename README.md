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

## Layout fluido

- Contenedor único `contenedor`: `width: min(92vw, 1440px)` con padding lateral `clamp(1rem, 4vw, 3rem)`.
- Utilidad `seccion`: `padding-block: clamp(4rem, 8vh, 7rem)`.
- Tipografía fluida definida una sola vez en `@theme` (`src/styles/index.css`): `text-hero`, `text-h2`,
  `text-h3`, `text-lead`, `text-body`, `text-btn`, `text-small`, `text-eyebrow`, `text-logo`, `text-display`.
- Reset base explícito para que Edge y Chrome rendericen igual.
- Verificado en 375, 768, 1024, 1366×768, 1536×864, 1920×1080 y 2560×1440: el hero mide exactamente
  el alto de la ventana y en 1366×768 ninguna sección pasa del alto de la pantalla.

## Comportamiento de la propuesta

- Los enlaces del navbar y del footer, y el botón "Ver menú", hacen scroll suave a su sección.
- "Ver carta completa" y las fotos de la galería abren el visor propio (`Visor.jsx`): flechas,
  miniaturas, Esc, clic fuera, swipe, foco atrapado y bloqueo de scroll.
- El resto de los botones (Reservar, Cómo llegar, WhatsApp, redes, Más información) muestran el toast
  "Próximamente 🌮". Es el comportamiento por defecto de `Button` cuando no recibe `onClick` ni `href`.
- Si `public/img/fachada.jpg` (foto en alta resolución para el hero) no existe, el hero muestra el fondo
  rosa mexicano de respaldo.

## Datos reales del cliente

- `src/data/menuReal.js`: negocio, fotos, páginas de la carta, destacados y menú completo.
- `src/data/imagenes.js`: medidas, textos alternativos y encuadre (`object-position`) de cada imagen.
- `public/img/fotos/` y `public/img/carta/`: fotos y las 6 páginas de la carta física.

## Pendientes de contenido real

- Foto de la fachada en alta resolución para el fondo del hero (`public/img/fachada.jpg`)
- Historia del lugar (sección Nosotros)
- Dirección exacta, horario, teléfono y mapa embebido (`src/components/Contact.jsx`)
- Enlaces reales de WhatsApp, Facebook e Instagram
- Eventos y promociones (`src/data/events.js`)
- Confirmar precios y descripciones de la carta (`src/data/menuReal.js`)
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
