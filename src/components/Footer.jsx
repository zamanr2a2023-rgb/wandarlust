import { Globe2, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navLinks } from '../data/siteData'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="section-eyebrow">Wanderlust Travel</p>
          <h3>Designed for travelers who expect more than a booking.</h3>
          <p className="footer-copy">
            Private itineraries, luxury stays, and concierge support for honeymoons, VIP escapes, and bespoke journeys.
          </p>
        </div>

        <div>
          <h4>Navigate</h4>
          <div className="footer-links">
            {navLinks.slice(1).map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4>Contact</h4>
          <div className="footer-contact">
            <a href="mailto:hello@wanderlusttravel.com">
              <Mail size={16} /> hello@wanderlusttravel.com
            </a>
            <a href="tel:+8801700000000">
              <Phone size={16} /> +880 17 0000 0000
            </a>
            <p>
              <MapPin size={16} /> Dhaka, Bangladesh
            </p>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Globe2 size={16} /> Social Journal
            </a>
          </div>
        </div>

        <div>
          <h4>Newsletter</h4>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" aria-label="Email address" />
            <button className="button button--secondary" type="button">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Wanderlust Travel. Crafted for premium travel planning.</p>
        <div className="footer-bottom__links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
