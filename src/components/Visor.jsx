import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
const SWIPE_MIN = 50

/**
 * Visor de imágenes (lightbox) propio, sin librerías.
 * - Flechas (botones y teclado ← →), miniaturas y swipe en pantallas táctiles.
 * - Se cierra con Esc, con el botón o con clic fuera de la imagen.
 * - Atrapa el foco dentro del modal, bloquea el scroll del body y devuelve el foco al cerrar.
 * - Las imágenes nunca se muestran más grandes que su tamaño natural (máx. 85vh de alto).
 *
 * Se monta solo mientras está abierto: <Visor items={...} startIndex={i} onClose={...} />
 *
 * @param {{src: string, alt: string, titulo: string, width: number, height: number}[]} items
 */
export default function Visor({ items, startIndex = 0, onClose, label = 'Visor de imágenes' }) {
  const [index, setIndex] = useState(startIndex)
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const thumbsRef = useRef(null)
  const pointerStart = useRef(null)
  const justSwiped = useRef(false)

  const total = items.length
  const current = items[index]
  const go = useCallback((step) => setIndex((i) => (i + step + total) % total), [total])

  // Bloqueo de scroll del body y retorno del foco al elemento que abrió el visor
  useEffect(() => {
    const opener = document.activeElement
    const html = document.documentElement
    const previous = { overflow: html.style.overflow, gutter: html.style.scrollbarGutter }
    html.style.scrollbarGutter = 'stable'
    html.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      html.style.overflow = previous.overflow
      html.style.scrollbarGutter = previous.gutter
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  // Teclado: Esc, flechas y foco atrapado con Tab
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight') {
        go(1)
      } else if (e.key === 'ArrowLeft') {
        go(-1)
      } else if (e.key === 'Tab') {
        const focusables = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const inside = dialogRef.current.contains(document.activeElement)
        if (e.shiftKey && (document.activeElement === first || !inside)) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [go, onClose])

  // Mantener visible la miniatura activa
  useEffect(() => {
    thumbsRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [index])

  // Clic fuera de la imagen (en el fondo) cierra el visor
  const onBackdropClick = (e) => {
    if (justSwiped.current) {
      justSwiped.current = false
      return
    }
    if (e.target === e.currentTarget || e.target.dataset.fondo !== undefined) onClose()
  }

  const onPointerDown = (e) => {
    pointerStart.current = { x: e.clientX, y: e.clientY }
  }

  const onPointerUp = (e) => {
    if (!pointerStart.current) return
    const dx = e.clientX - pointerStart.current.x
    const dy = e.clientY - pointerStart.current.y
    pointerStart.current = null
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) {
      justSwiped.current = true
      go(dx < 0 ? 1 : -1)
    }
  }

  const arrowClasses =
    'absolute top-1/2 z-10 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-noche/80 text-crema ring-2 ring-crema/40 transition hover:bg-rosa-profundo hover:ring-crema active:scale-95'

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="on-dark fixed inset-0 z-[80] flex flex-col bg-noche/95 text-crema backdrop-blur-sm"
      onClick={onBackdropClick}
    >
      <div data-fondo className="contenedor flex shrink-0 items-center justify-between gap-4 py-[clamp(0.5rem,1.5vh,1rem)]">
        <p data-fondo aria-live="polite" className="font-display text-h3 tracking-wide">
          {current.titulo}
          <span className="ml-3 font-sans text-small font-bold text-crema/75">
            {index + 1} / {total}
          </span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar visor"
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-crema/10 text-crema ring-2 ring-crema/30 transition hover:bg-rosa-profundo hover:ring-crema active:scale-95"
        >
          <X aria-hidden="true" className="size-6" />
        </button>
      </div>

      <div
        data-fondo
        className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-[clamp(0.75rem,6vw,5.5rem)]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointerStart.current = null)}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          draggable="false"
          className="h-auto max-h-[min(85vh,100%)] w-auto max-w-full rounded-2xl object-contain shadow-[0_20px_60px_rgb(0_0_0/0.5)] ring-4 ring-amarillo select-none"
        />

        {total > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Imagen anterior" className={`${arrowClasses} left-[clamp(0.25rem,1.5vw,1.5rem)]`}>
              <ChevronLeft aria-hidden="true" className="size-7" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Imagen siguiente" className={`${arrowClasses} right-[clamp(0.25rem,1.5vw,1.5rem)]`}>
              <ChevronRight aria-hidden="true" className="size-7" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <ul
          ref={thumbsRef}
          data-fondo
          aria-label="Miniaturas"
          className="contenedor flex shrink-0 gap-2 overflow-x-auto py-[clamp(0.5rem,1.5vh,1rem)] sm:justify-center"
        >
          {items.map((item, i) => (
            <li key={item.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver ${item.titulo}`}
                aria-current={i === index}
                className={`block cursor-pointer overflow-hidden rounded-lg ring-2 transition ${
                  i === index ? 'opacity-100 ring-amarillo' : 'opacity-60 ring-transparent hover:opacity-100'
                }`}
              >
                <img
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-[clamp(3rem,8vh,4.5rem)] w-auto object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>,
    document.body,
  )
}
