import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Differentials from './components/Differentials.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Portfolio from './components/Portfolio.jsx'
import Steps from './components/Steps.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'
import BookingModal from './components/BookingModal.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'

export default function App() {
  const [booking, setBooking] = useState({ open: false, style: '' })
  const openBooking = (style = '') => setBooking({ open: true, style: typeof style === 'string' ? style : '' })
  const closeBooking = useCallback(() => setBooking((b) => ({ ...b, open: false })), [])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar onBook={openBooking} />
      <main>
        <Hero onBook={openBooking} />
        <Differentials />
        <About />
        <Services onBook={openBooking} />
        <Portfolio />
        <Steps onBook={openBooking} />
        <Testimonials />
        <FAQ />
        <FinalCTA onBook={openBooking} />
      </main>
      <Footer />
      <WhatsAppFab />
      <BookingModal open={booking.open} initialStyle={booking.style} onClose={closeBooking} />
    </MotionConfig>
  )
}
