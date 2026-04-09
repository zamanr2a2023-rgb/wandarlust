import { Link } from 'react-router-dom'
import Reveal from './Reveal'

function CTASection() {
  return (
    <section className="cta-panel">
      <div className="container">
        <Reveal className="cta-panel__inner">
          <p className="section-eyebrow">Private inquiry</p>
          <h2>Let Us Curate Your Next Extraordinary Journey</h2>
          <p>
            From once-in-a-lifetime honeymoons to discreet executive travel, our team designs every moment with care,
            polish, and precision.
          </p>
          <div className="button-row ">
            <Link className="button button--primary" to="/contact">
              Plan Your Journey
            </Link>
            <Link className="button button--secondary" to="/packages">
              View Signature Packages
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CTASection

