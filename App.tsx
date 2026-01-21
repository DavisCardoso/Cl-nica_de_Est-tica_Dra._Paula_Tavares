import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { BodyTreatments } from './components/BodyTreatments'
import { FacialTreatments } from './components/FacialTreatments'
import { WellnessSection } from './components/WellnessSection'
import { WhatsAppContact } from './components/WhatsAppContact'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BodyTreatments />
        <FacialTreatments />
        <WellnessSection />
        <WhatsAppContact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}