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
  sm: 'px-[1em] py-[0.55em] text-small',
  md: 'px-[1.5em] py-[0.8em] text-btn',
  lg: 'px-[1.6em] py-[0.85em] text-lead',
  // Solo ícono: requiere aria-label
  icon: 'size-12 p-0',
}

/**
 * Botón único del sitio con variantes primary, secondary y outline.
 * - Con `href` se dibuja como enlace (p. ej. para llevar a una sección).
 * - Sin `href` ni `onClick` muestra el toast "Próximamente 🌮" (función aún no disponible).
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  onClick,
  href,
  ...rest
}) {
  const showToast = useToast()
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" className="size-[1.25em] shrink-0" />}
      {children}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick ?? (() => showToast())} {...rest}>
      {content}
    </button>
  )
}
