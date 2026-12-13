import { useCallback, useEffect, useRef, useState } from 'react'
import { PartyPopper } from 'lucide-react'
import { ToastContext } from './useToast'

const DEFAULT_MESSAGE = 'Próximamente 🌮'
const DURATION = 2800

/**
 * Toast propio (sin librerías). Envuelve la app y expone `showToast` vía useToast().
 * Se anuncia a lectores de pantalla con una región aria-live.
 */
export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const showToast = useCallback((message = DEFAULT_MESSAGE) => {
    clearTimeout(timer.current)
    setToast({ id: Date.now(), message })
    timer.current = setTimeout(() => setToast(null), DURATION)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4 sm:bottom-8"
      >
        {toast && (
          <div
            key={toast.id}
            className="flex animate-toast items-center gap-3 rounded-full border-2 border-amarillo bg-noche py-3 pr-6 pl-3 text-crema shadow-[0_10px_30px_rgb(28_16_38/0.35)]"
          >
            <span className="grid size-9 place-items-center rounded-full bg-amarillo text-noche">
              <PartyPopper aria-hidden="true" className="size-5" />
            </span>
            <span className="font-display text-lead tracking-wide">{toast.message}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}
