import PageHero from '../components/PageHero'

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="This page provides a ready-to-style legal layout for your final travel terms, supplier conditions, and payment rules."
        image="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1800&q=80"
        compact
      />

      <section className="section legal-section">
        <div className="container prose">
          <h2>Bookings and Payments</h2>
          <p>
            Quotes, confirmations, deposits, and payment schedules should be documented in your final legal terms and
            aligned with supplier requirements.
          </p>
          <h2>Cancellations and Changes</h2>
          <p>
            Cancellation timelines and amendment fees may differ by hotel, airline, villa, or local experience partner.
            Replace this placeholder content with destination-specific language approved for your business.
          </p>
          <h2>Travel Responsibilities</h2>
          <p>
            Clients are responsible for ensuring passport validity, visas, health documentation, and personal travel
            insurance unless otherwise agreed in writing.
          </p>
        </div>
      </section>
    </>
  )
}

export default TermsPage

