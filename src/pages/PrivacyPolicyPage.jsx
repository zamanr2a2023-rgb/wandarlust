import PageHero from '../components/PageHero'

function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This placeholder legal page is structured for future review and replacement by your final policy text."
        image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80"
        compact
      />

      <section className="section legal-section">
        <div className="container prose">
          <h2>Information We Collect</h2>
          <p>
            Wanderlust Travel may collect information you provide through inquiry forms, newsletter subscriptions, and
            direct correspondence, including contact details and travel preferences.
          </p>
          <h2>How We Use Information</h2>
          <p>
            Information is used to respond to inquiries, design travel proposals, manage client communication, and
            improve service quality. Replace this with your finalized compliance language before launch.
          </p>
          <h2>Data Security</h2>
          <p>
            We aim to protect submitted information through appropriate operational safeguards and only share details
            with relevant travel partners when necessary to deliver the requested service.
          </p>
        </div>
      </section>
    </>
  )
}

export default PrivacyPolicyPage

