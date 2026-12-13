const DOTS = ['bg-amarillo', 'bg-morado', 'bg-naranja', 'bg-azul-cielo', 'bg-turquesa']

/**
 * Encabezado de sección: etiqueta pequeña, título display y bajada opcional.
 * @param {'light'|'dark'} tone  Fondo sobre el que va.
 */
export default function SectionTitle({ id, eyebrow, title, subtitle, tone = 'light', align = 'center' }) {
  const isDark = tone === 'dark'
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <p className="rounded-full bg-amarillo px-3 py-1 text-xs font-extrabold tracking-[0.18em] text-noche uppercase">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`text-4xl leading-tight sm:text-5xl ${isDark ? 'text-crema' : 'text-rosa-profundo'}`}>
        {title}
      </h2>
      <span aria-hidden="true" className="flex gap-1.5">
        {DOTS.map((dot) => (
          <span key={dot} className={`size-2 rounded-full ${dot}`} />
        ))}
      </span>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${isDark ? 'text-crema/90' : 'text-madera'}`}>{subtitle}</p>
      )}
    </div>
  )
}
