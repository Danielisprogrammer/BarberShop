import { useState } from 'react'

function Navbar() {
  
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="m-4 px-6 md:px-20 py-6 relative z-50">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold font-poppins">
          Barber<span className="text-barber-primary">Shop✂️</span>
        </h1>

        {/* LIENS POUR ORDINATEUR */}
        <ul className="hidden md:flex space-x-4 items-center gap-12 font-montserrat">
          <li><a href="#acceuil" className="hover:text-barber-primary transition-colors">Acceuil</a></li>
          <li><a href="#services" className="hover:text-barber-primary transition-colors">Nos Coupes</a></li>
          <li><a href="#contact" className="hover:text-barber-primary transition-colors">A propos</a></li>
        </ul>

        <button className="hidden md:block bg-barber-primary rounded-3xl p-3 font-bold font-poppins text-white">
          Prendre RDV
        </button>

        {/* BOUTON HAMBURGER  */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="text-barber-text hover:text-barber-primary focus:outline-none"
          >
            {isOpen ? (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MENU DÉROULANT SUR MOBILE */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden mt-4 rounded-2xl bg-gray-900 text-white p-6 font-montserrat shadow-lg absolute left-4 right-4`}>
        <ul className="flex flex-col gap-6 items-center text-center">
          <li><a href="#acceuil" onClick={() => setIsOpen(false)} className="block py-2 text-lg hover:text-barber-primary">Acceuil</a></li>
          <li><a href="#services" onClick={() => setIsOpen(false)} className="block py-2 text-lg hover:text-barber-primary">Nos Coupes</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)} className="block py-2 text-lg hover:text-barber-primary">A propos</a></li>
          <li className="w-full pt-2">
            <button className="w-full bg-barber-primary rounded-3xl p-3 font-bold font-poppins">
              Prendre RDV
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
function Hero() {
  return (
    <section id="acceuil" className="flex flex-col md:flex-row items-center justify-center  gap-8 px-6 md:px-20 py-12">
      <div className="flex-1">
        <button className='md:rounded-2xl w-4 h-1/3 text-barber-primary bg-barber-background'>DISPONIBLE MAINTENANT</button>
        <h1 className='md: text-lg mb-2 font-montserrat text-barber-text font-bold'>
          L'art du style,
        </h1>
        <h1 className='md: text-lg mb-2 font-montserrat text-barber-primary'>
           a portee de Clic.
        </h1>
        <p className='md: text-base mb-6 font-montserrat text-barber-text'>
            Consultez nos coupes, choisissez votre style, et prenez
            rendez-vous en quelques secondes — directement via
            WhatsApp
        </p>
        <button className="md: bg-barber-primary rounded-3xl px-6 py-3 font-bold font-poppins text-white">
          Prendre RDV
        </button>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="app-container bg-barber-background text-xl text-barber-text min-h-screen">
      <Navbar />
      <Hero />
    </div>
  )
}

export default App