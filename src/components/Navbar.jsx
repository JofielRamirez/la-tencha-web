import { useEffect, useState } from 'react'
import { CalendarCheck, Menu, X } from 'lucide-react'
import { navLinks } from '../data/navigation'
import Button from './Button'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar el menú móvil con Escape y al pasar a escritorio
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-noche/95 shadow-[0_2px_0_0_var(--color-rosa-mexicano)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        <a href="#inicio" className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo className="text-3xl lg:text-4xl" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="rounded-full px-3 py-2 font-bold text-crema transition-colors hover:bg-crema/10 hover:text-amarillo"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button size="sm" icon={CalendarCheck} className="hidden sm:inline-flex lg:px-5 lg:py-2.5 lg:text-base">
            Reservar
          </Button>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-full text-crema transition-colors hover:bg-crema/10 active:bg-crema/20 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-7" /> : <Menu aria-hidden="true" className="size-7" />}
          </button>
        </div>
      </nav>

      <div id="menu-movil" hidden={!open} className="border-t border-crema/15 bg-noche lg:hidden">
        <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 font-display text-2xl tracking-wide text-crema transition-colors hover:bg-crema/10 hover:text-amarillo"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 pb-2 sm:hidden">
            <Button icon={CalendarCheck} className="w-full">
              Reservar
            </Button>
          </li>
        </ul>
      </div>
    </header>
  )
}
