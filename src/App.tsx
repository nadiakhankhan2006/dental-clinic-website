import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import About from './components/About'
import Services from './components/Services'
import Doctors from './components/Doctors'
import Reviews from './components/Reviews'
import BeforeAfter from './components/BeforeAfter'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Appointment from './components/Appointment'
import AppointmentCta from './components/AppointmentCta'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Doctors />
        <Reviews />
        <BeforeAfter />
        <Faq />
        <Contact />
        <Appointment />
        <AppointmentCta />
      </main>
      <Footer />
    </>
  )
}

export default App
