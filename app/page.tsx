import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { WhatIsSolventa } from "@/components/what-is-solventa"
import { HowItWorks } from "@/components/how-it-works"
import { WhyItWorks } from "@/components/why-it-works"
import { ForBusinesses } from "@/components/for-businesses"
import { SecuritySection } from "@/components/security-section"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F7F3]">
      <Header />
      <HeroSection />
      <ProblemSection />
      <WhatIsSolventa />
      <HowItWorks />
      <WhyItWorks />
      <ForBusinesses />
      <SecuritySection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
