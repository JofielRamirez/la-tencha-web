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
        <h3 className="text-h3 tracking-wide text-noche">{title}</h3>
        <div className="mt-1 text-madera">{children}</div>
      </div>
    </div>
  )
}

/** Espacio para el mapa embebido, con un patrón de calles hecho en CSS. */
function MapPlaceholder() {
  return (
    <div className="relative flex min-h-[20rem] flex-col items-center justify-center overflow-hidden rounded-[2rem] border-4 border-dashed border-madera/30 bg-azul-cielo/25 p-6 text-center md:min-h-full">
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
      <p className="relative mt-5 font-display text-h3 tracking-wide text-noche">Aquí irá el mapa</p>
      <p className="relative mt-1 rounded-full bg-crema/90 px-3 py-1 text-small font-bold text-madera">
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
    <section id="contacto" aria-labelledby="contacto-titulo" className="seccion bg-crema">
      <div className="contenedor grid gap-[clamp(2rem,4vw,4rem)] md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <SectionTitle
            id="contacto-titulo"
            eyebrow="Contacto"
            title="Ven a visitarnos"
            align="left"
            subtitle="Estamos en Tecate, Baja California. La dirección exacta, el horario y los enlaces están por confirmar."
          />

          <div className="grid gap-4 xl:grid-cols-2">
          <InfoCard icon={MapPin} title="Dirección" iconColor="bg-rosa-profundo text-white">
            <address className="not-italic">
              {ADDRESS.line1}
              <br />
              {ADDRESS.line2}
            </address>
          </InfoCard>

          <InfoCard icon={Clock} title="Horario" iconColor="bg-amarillo text-noche">
            <dl className="grid gap-y-1">
              {SCHEDULE.map((row) => (
                <div key={row.days} className="contents">
                  <dt className="font-semibold">{row.days}</dt>
                  <dd className="mb-1 whitespace-nowrap">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-small font-semibold text-rosa-profundo">Horario por confirmar</p>
          </InfoCard>
          </div>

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
