import Navigation from '@/components/Navigation'
import Background from '@/components/Background'
import Hero from '@/components/Hero'
import Offerings from '@/components/Offerings'
import FeaturedIn from '@/components/FeaturedIn'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import Team from '@/components/Team'
import NewsInsights from '@/components/NewsInsights'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="scanlines">
      {/* Fixed elements */}
      <Navigation />
      <Background />
      
      {/* Page sections */}
      <Hero />
      <Offerings />
      <FeaturedIn />
      <Portfolio />
      <Testimonials />
      <Team />
      <NewsInsights />
      <CTASection />
      <Footer />
    </main>
  )
}
