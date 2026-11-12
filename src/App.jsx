import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import Feature from './components/Feature'
import About from './components/About'
import Approach from './components/Approach'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#trabajo">
        Saltar al contenido
      </a>

      <Header />

      <main>
        <Hero />
        <Work />
        <Feature />
        <About />
        <Approach />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
