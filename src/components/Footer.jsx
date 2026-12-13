import { MapPin } from 'lucide-react'
import { navLinks } from '../data/navigation'
import { palette } from '../styles/palette'
import Button from './Button'
import Foquitos from './Foquitos'
import Logo from './Logo'
import PapelPicado from './PapelPicado'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

const SOCIALS = [
  { label: 'WhatsApp', icon: WhatsAppIcon, variant: 'primary' },
  { label: 'Facebook', icon: FacebookIcon, variant: 'secondary' },
  { label: 'Instagram', icon: InstagramIcon, variant: 'outline' },
]

export default function Footer() {
  return (
    <footer className="on-dark relative bg-noche text-crema">
      {/* Papel picado invertido: las banderitas suben desde el borde del footer */}
      <div className="absolute inset-x-0 bottom-full">
        <PapelPicado inverted count={30} stringClassName="bg-noche" />
      </div>

      <div className="contenedor grid gap-[clamp(2rem,4vw,3.5rem)] pt-[clamp(3rem,7vh,5rem)] pb-[clamp(2rem,4vh,3rem)] md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <a href="#inicio" className="self-start rounded-lg">
            <Logo className="text-h2" />
          </a>
          <p className="max-w-[22rem] text-crema/85">
            Texto de ejemplo: una frase corta de despedida o el lema del lugar.
          </p>
          <p className="inline-flex items-center gap-2 font-semibold text-amarillo">
            <MapPin aria-hidden="true" className="size-4" />
            Tecate, Baja California
          </p>
        </div>

        <nav aria-label="Secciones del sitio">
          <h2 className="text-h3 tracking-wide text-amarillo">Secciones</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="rounded font-semibold text-crema/85 transition-colors hover:text-amarillo hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-h3 tracking-wide text-amarillo">Síguenos</h2>
          <ul className="mt-4 flex gap-3">
            {SOCIALS.map(({ label, icon, variant }) => (
              <li key={label}>
                <Button size="icon" variant={variant} icon={icon} aria-label={label} className="text-crema" />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-small text-crema/70">Enlaces por agregar.</p>
        </div>
      </div>

      <Foquitos wire={palette.crema} className="opacity-80" />

      <div className="border-t border-crema/15">
        <div className="contenedor flex flex-col items-center justify-between gap-2 py-6 text-small text-crema/75 sm:flex-row">
          <p>© 2026 La Tencha</p>
          <p>Propuesta visual v0.1 · contenido de ejemplo</p>
        </div>
      </div>
    </footer>
  )
}
