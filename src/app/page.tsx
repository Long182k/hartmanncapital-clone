import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import MediaMarquee from '@/components/MediaMarquee'
import Portfolio from '@/components/Portfolio'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Fixed Header */}
      <Header />
      
      {/* Page sections */}
      <Hero />
      <Stats />
      <MediaMarquee />
      <Portfolio />
      <CTA />
      <Footer />
    </main>
  )
}
