import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ToastProvider from './components/Toast'

export default function App() {
  return (
    <ToastProvider>
      <a
        href="#contenido"
        className="sr-only z-[70] rounded-full bg-amarillo px-4 py-2 font-bold text-noche focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <div className="h-[120vh]" />
      </main>
    </ToastProvider>
  )
}
