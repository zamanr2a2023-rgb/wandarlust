import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import FAQAccordion from '../components/FAQAccordion'
import { faqs } from '../data/siteData'

function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Planning clarity for booking, customization, payments, and travel support."
        description="A dedicated overview of the questions we receive most often from new clients."
        image="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=80"
        compact
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <FAQAccordion groups={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default FAQPage

