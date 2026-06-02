"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DestinationsSection } from "@/components/destinations-section"
import { BookingSection } from "@/components/booking-section"
import { ExperiencesSection } from "@/components/experiences-section"
import { DealsSection } from "@/components/deals-section"
import { Footer } from "@/components/footer"
import { AuthModal } from "@/components/auth-modal"

export default function Home() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <main className="min-h-screen">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      <HeroSection />
      <DestinationsSection />
      <BookingSection />
      <ExperiencesSection />
      <DealsSection />
      <Footer />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </main>
  )
}
