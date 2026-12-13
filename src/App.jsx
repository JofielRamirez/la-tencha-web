import About from './components/About'
import Contact from './components/Contact'
import Events from './components/Events'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import MenuPreview from './components/MenuPreview'
import Navbar from './components/Navbar'
import Talavera from './components/Talavera'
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
        <About />
        <Talavera />
        <MenuPreview />
        <Talavera />
        <Gallery />
        <Events />
        <Contact />
      </main>
      <Footer />
    </ToastProvider>
  )
}
