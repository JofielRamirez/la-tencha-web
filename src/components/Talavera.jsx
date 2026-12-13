import { talavera } from '../styles/palette'

/** Franja de azulejo talavera que sirve como separador entre secciones. */
export default function Talavera({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-10 border-y-4 border-madera opacity-90 ${className}`}
      style={{ backgroundImage: talavera(), backgroundSize: '32px 32px', backgroundPosition: 'center' }}
    />
  )
}
