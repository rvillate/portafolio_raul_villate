import './App.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Process from './sections/Process'
import Stack from './sections/Stack'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { RevealOnScroll } from './components/shared/RevealOnScroll'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <RevealOnScroll>
          <Hero />
        </RevealOnScroll>

        <RevealOnScroll>
          <Services />
        </RevealOnScroll>

        <RevealOnScroll>
          <Projects />
        </RevealOnScroll>

        <RevealOnScroll>
          <Process />
        </RevealOnScroll>

        <RevealOnScroll>
          <Stack />
        </RevealOnScroll>
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
