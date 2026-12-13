import { useToast } from './useToast'

const BASE =
  'inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full font-extrabold ' +
  'transition-[transform,box-shadow,background-color,color] duration-150 ease-out ' +
  'hover:-translate-y-0.5 active:translate-y-0.5 disabled:pointer-events-none disabled:opacity-50'

const VARIANTS = {
  primary:
    'bg-rosa-profundo text-white shadow-[0_4px_0_0_#7a0f40] hover:shadow-[0_6px_0_0_#7a0f40] active:shadow-[0_1px_0_0_#7a0f40]',
  secondary:
    'bg-morado text-white shadow-[0_4px_0_0_#3b1f5f] hover:shadow-[0_6px_0_0_#3b1f5f] active:shadow-[0_1px_0_0_#3b1f5f]',
  // Hereda el color del texto del contenedor (o de className): sirve en fondos claros y oscuros
  outline: 'border-2 border-current bg-transparent hover:bg-current/10 active:bg-current/20',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-7 py-3.5 text-lg',
  // Solo ícono: requiere aria-label
  icon: 'size-12 p-0',
}

/**
 * Botón único del sitio con variantes primary, secondary y outline.
 * En esta propuesta visual, si no recibe onClick muestra el toast "Próximamente 🌮".
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  onClick,
  ...rest
}) {
  const showToast = useToast()

  return (
    <button
      type="button"
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      onClick={onClick ?? (() => showToast())}
      {...rest}
    >
      {Icon && <Icon aria-hidden="true" className="size-5 shrink-0" />}
      {children}
    </button>
  )
}
