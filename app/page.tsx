import { HeroSlider } from "@/components/hero-slider"
import { AboutSection } from "@/components/about-section"
import { StatsSection } from "@/components/stats-section"
import { TechnicalCoursesSection } from "@/components/technical-courses-section"
import { WhyBugemaSection } from "@/components/why-bugema-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSlider />
        <AboutSection />
        <StatsSection />
        <TechnicalCoursesSection />
        <WhyBugemaSection />
      </main>
      <Footer />
    </div>
  )
}
