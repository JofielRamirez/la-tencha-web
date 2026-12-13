// Íconos sencillos de redes, dibujados a mano en el mismo estilo de trazo que lucide
// (lucide-react ya no incluye logotipos de marcas).
const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function FacebookIcon({ className = 'size-5' }) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V21M6 11h8" />
    </svg>
  )
}

export function InstagramIcon({ className = 'size-5' }) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'size-5' }) {
  return (
    <svg {...svgProps} className={className}>
      <path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.6 19z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z" />
    </svg>
  )
}
