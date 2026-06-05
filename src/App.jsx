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

        <button className="hidden md:block bg-barber-primary rounded-3xl p-3 font-bold font-poppins text-white hover:bg-barber-hover transition-colors">
          Prendre RDV
        </button>

        {/* BOUTON HAMBURGER */}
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
    <section id="acceuil" className="flex flex-col items-center justify-center text-center md:text-left px-6 md:px-20 py-12 md:py-24 max-w-5xl mx-auto">
      <div className="flex flex-col items-center md:items-start gap-4 w-full">
        
        <span className="inline-block border-2 border-barber-primary/30 rounded-2xl px-4 py-2 text-sm font-bold font-poppins text-barber-primary bg-barber-background hover:text-white hover:bg-barber-hover transition-colors duration-200 cursor-default">
          DISPONIBLE MAINTENANT
        </span>
        
       
        <div className="mt-2">
          <h1 className="font-poppins text-barber-text font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            L'art du style,
          </h1>
          <h1 className="font-poppins text-barber-primary font-extrabold text-4xl md:text-6xl tracking-tight leading-tight">
            à portée de clic.
          </h1>
        </div>

        
        <p className="text-base md:text-lg text-gray-400 font-montserrat max-w-xl mt-2 leading-relaxed">
          Consultez nos coupes, choisissez votre style, et prenez
          rendez-vous en quelques secondes — directement via
          WhatsApp.
        </p>
        
        {/* Bouton d'action principal */}
        <button className="mt-4 bg-barber-primary rounded-3xl px-8 py-4 font-bold font-poppins text-white hover:bg-barber-hover transition-all duration-200 shadow-md hover:shadow-barber-primary/20">
          Prendre RDV
        </button>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 px-6 md:px-20 bg-gray-900 text-center">
      <div className="mb-12">
        <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white">
          Nos <span className="text-barber-primary">Coupes & Soins</span>
        </h2>
        <p className="text-gray-400 font-montserrat mt-4 max-w-xl mx-auto text-base">
          Un aperçu de nos prestations. Cliquez sur une catégorie ou passez commande pour réserver votre place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* Carte 1 */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-barber-primary/50 transition-all">
          <div className="text-4xl mb-4">✂️</div>
          <h3 className="text-xl font-bold text-white font-poppins">Coupes de Cheveux</h3>
          <p className="text-gray-400 text-sm mt-2 font-montserrat">Dégradés, coupes classiques ou modernes adaptées à votre visage.</p>
        </div>

        {/* Carte 2 */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-barber-primary/50 transition-all">
          <div className="text-4xl mb-4">🪒</div>
          <h3 className="text-xl font-bold text-white font-poppins">Soin de la Barbe</h3>
          <p className="text-gray-400 text-sm mt-2 font-montserrat">Rasage traditionnel, traçage précis et application d'huiles hydratantes.</p>
        </div>

        {/* Carte 3 */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-barber-primary/50 transition-all">
          <div className="text-4xl mb-4">👑</div>
          <h3 className="text-xl font-bold text-white font-poppins">Formule Complète</h3>
          <p className="text-gray-400 text-sm mt-2 font-montserrat">Le pack VIP : Coupe de cheveux, barbe, shampoing et massage du visage.</p>
        </div>

      </div>

      <div className="mt-12">
        <a 
          href="#catalogue-complet" 
          className="inline-block bg-transparent border-2 border-barber-primary text-barber-primary hover:bg-barber-primary hover:text-white px-6 py-3 rounded-3xl font-bold font-poppins transition-all duration-200"
        >
          Voir tout le catalogue (Tarifs complets)
        </a>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="app-container bg-barber-background text-xl text-barber-text min-h-screen">
      <Navbar />
      <Hero />
      <Services />
    </div>
  )
}

export default App