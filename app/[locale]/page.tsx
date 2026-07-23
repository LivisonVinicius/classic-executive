import Hero from "@/components/Hero"
import WhyChooseUs from "@/components/WhyChooseUs"
import Fleet from "@/components/Fleet"
import PopularRoutes from "@/components/PopularRoutes"
import HowItWorks from "@/components/HowItWorks"
import PaymentAndCTA from "@/components/PaymentAndCTA"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"

export default function Home() {
  return (
    <main>
      <Hero />

      <PopularRoutes />

      <WhyChooseUs />

      <HowItWorks />

      <PaymentAndCTA />

      <WhatsAppButton />

      <Footer />
    </main>
  )
}
