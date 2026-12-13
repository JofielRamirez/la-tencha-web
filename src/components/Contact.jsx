import { Clock, MapPin, Navigation } from 'lucide-react'
import Button from './Button'
import SectionTitle from './SectionTitle'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

// Datos de EJEMPLO: reemplazar con la dirección y el horario reales
const ADDRESS = { line1: 'Calle y número por confirmar', line2: 'Tecate, B.C.' }
const SCHEDULE = [
  { days: 'Lunes a viernes', hours: '00:00 – 00:00' },
  { days: 'Sábado y domingo', hours: '00:00 – 00:00' },
]

function InfoCard({ icon: Icon, title, iconColor, children }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-madera/10">
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${iconColor}`}>
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <div>
        <h3 className="text-xl tracking-wide text-noche">{title}</h3>
        <div className="mt-1 text-madera">{children}</div>
      </div>
    </div>
  )
}

/** Espacio para el mapa embebido, con un patrón de calles hecho en CSS. */
function MapPlaceholder() {
  return (
    <div className="relative flex min-h-80 flex-col items-center justify-center overflow-hidden rounded-[2rem] border-4 border-dashed border-madera/30 bg-azul-cielo/25 p-6 text-center md:min-h-full">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-crema) 10px, transparent 10px), linear-gradient(90deg, var(--color-crema) 10px, transparent 10px), linear-gradient(35deg, transparent 48%, var(--color-amarillo) 48%, var(--color-amarillo) 52%, transparent 52%)',
          backgroundSize: '90px 90px, 120px 120px, 100% 100%',
        }}
      />
      <span className="relative grid size-16 animate-bounce place-items-center rounded-full rounded-br-none bg-rosa-profundo text-white shadow-lg [animation-duration:2s]">
        <MapPin aria-hidden="true" className="size-8" />
      </span>
      <p className="relative mt-5 font-display text-2xl tracking-wide text-noche">Aquí irá el mapa</p>
      <p className="relative mt-1 rounded-full bg-crema/90 px-3 py-1 text-sm font-bold text-madera">
        Mapa embebido · por agregar
      </p>
      <Button variant="secondary" icon={Navigation} className="relative mt-6">
        Cómo llegar
      </Button>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-crema py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 md:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-5">
          <SectionTitle
            id="contacto-titulo"
            eyebrow="Contacto"
            title="Ven a visitarnos"
            align="left"
            subtitle="Ubicación, horario y redes. Toda la información de esta sección es de ejemplo."
          />

          <InfoCard icon={MapPin} title="Dirección" iconColor="bg-rosa-profundo text-white">
            <address className="not-italic">
              {ADDRESS.line1}
              <br />
              {ADDRESS.line2}
            </address>
          </InfoCard>

          <InfoCard icon={Clock} title="Horario" iconColor="bg-amarillo text-noche">
            <dl className="grid gap-x-4 gap-y-1 min-[400px]:grid-cols-[auto_1fr]">
              {SCHEDULE.map((row) => (
                <div key={row.days} className="contents">
                  <dt className="font-semibold">{row.days}</dt>
                  <dd className="whitespace-nowrap">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-sm font-semibold text-rosa-profundo">Horario por confirmar</p>
          </InfoCard>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <Button icon={WhatsAppIcon} size="lg" className="sm:col-span-2">
              Escríbenos por WhatsApp
            </Button>
            <Button variant="secondary" icon={FacebookIcon}>
              Facebook
            </Button>
            <Button variant="outline" icon={InstagramIcon} className="text-noche">
              Instagram
            </Button>
          </div>
        </div>

        <MapPlaceholder />
      </div>
    </section>
  )
}
