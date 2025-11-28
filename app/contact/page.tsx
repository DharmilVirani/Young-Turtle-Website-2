import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { OceanMap } from "@/components/contact/ocean-map"
import { ContactForm } from "@/components/contact/contact-form"
import { CollaborationTypes } from "@/components/contact/collaboration-types"
import { CalmPhilosophyFooter } from "@/components/contact/calm-philosophy-footer"

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <ContactHero />
        <OceanMap />
        <ContactForm />
        <CollaborationTypes />
        <CalmPhilosophyFooter />
      </main>
      <Footer />
    </>
  )
}
