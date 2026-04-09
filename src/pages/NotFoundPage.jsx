import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

function NotFoundPage() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="The journey you’re looking for is no longer here."
        description="Let’s guide you back to our destinations, packages, or private inquiry page."
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80"
        compact
      >
        <div className="button-row">
          <Link className="button button--primary" to="/">
            Back Home
          </Link>
          <Link className="button button--secondary" to="/contact">
            Contact Us
          </Link>
        </div>
      </PageHero>
    </>
  )
}

export default NotFoundPage

