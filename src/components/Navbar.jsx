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
      <nav aria-label="Principal" className="contenedor flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#inicio" className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo className="text-logo" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="rounded-full px-[0.8em] py-[0.5em] text-btn font-bold text-crema transition-colors hover:bg-crema/10 hover:text-amarillo"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button size="sm" icon={CalendarCheck} className="lg:text-btn">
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
        <ul className="contenedor flex flex-col py-3">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 font-display text-h3 tracking-wide text-crema transition-colors hover:bg-crema/10 hover:text-amarillo"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
