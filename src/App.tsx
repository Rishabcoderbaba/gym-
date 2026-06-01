import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { MembershipPlans } from '@/components/sections/MembershipPlans'
import { About } from '@/components/sections/About'
import { Facilities } from '@/components/sections/Facilities'
import { TransformationGallery } from '@/components/sections/TransformationGallery'
import { Testimonials } from '@/components/sections/Testimonials'
import { Contact } from '@/components/sections/Contact'
import { AIChatbot } from '@/components/chat/AIChatbot'
import { WhatsAppButton } from '@/components/floating/WhatsAppButton'
import { useLoading } from '@/hooks/useLoading'

function App() {
  const isLoading = useLoading(2200)

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <div className={isLoading ? 'overflow-hidden h-screen' : ''}>
        <Navbar />
        <main>
          <Hero />
          <MembershipPlans />
          <About />
          <Facilities />
          <TransformationGallery />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
        <AIChatbot />
      </div>
    </>
  )
}

export default App
