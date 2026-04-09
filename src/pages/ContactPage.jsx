import { MessageCircle, PhoneCall } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import InquiryForm from '../components/InquiryForm'

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Begin your journey with a private conversation."
        description="Tell us where you want to go, how you like to travel, and the atmosphere you want your trip to hold."
        image="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1800&q=80"
        compact
      />

      <section className="section">
        <div className="container split-layout split-layout--top">
          <Reveal className="split-layout__content">
            <SectionHeading
              eyebrow="Inquiry form"
              title="Share your plans and a travel designer will follow up with a curated direction."
            />
            <InquiryForm />
          </Reveal>

          <Reveal className="split-layout__media" delay={0.1}>
            <div className="contact-panel">
              <h3>Contact details</h3>
              <p>Email: hello@wanderlusttravel.com</p>
              <p>Phone: +880 17 0000 0000</p>
              <p>Office hours: Mon - Sat, 10:00 AM - 7:00 PM</p>
              <div className="button-row button-row--stack">
                <a className="button button--primary" href="https://wa.me/8801700000000" target="_blank" rel="noreferrer">
                  <MessageCircle size={18} /> WhatsApp Concierge
                </a>
                <a className="button button--secondary" href="tel:+8801700000000">
                  <PhoneCall size={18} /> Call Our Team
                </a>
              </div>
              <div className="map-frame" aria-label="Map placeholder">
                Luxury office map embed placeholder
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default ContactPage

