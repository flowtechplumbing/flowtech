import { TopHeader, Navbar, Footer } from '../components/Layout'
import { Hero, IntroductionSection, ServicesSection, WarrantySection, WhyChooseUsSection, ExpertTeamSection, ContactSection, NewsSection, LogosSection } from '../components/Sections'

function HomePage() {
  return (
    <>
      <TopHeader />
      <Navbar />
      <Hero />
      <IntroductionSection />
      <ServicesSection />
      <WarrantySection />
      <WhyChooseUsSection />
      <ExpertTeamSection />
      <ContactSection />
      <NewsSection />
      <LogosSection />
      <Footer />
    </>
  )
}

export default HomePage
