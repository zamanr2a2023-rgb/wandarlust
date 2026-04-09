import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <div
        className="destination-card__media"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(10, 10, 10, 0.06), rgba(10, 10, 10, 0.3)), url(${destination.image})`,
        }}
      />
      <div className="destination-card__panel">
        <p className="card-tag destination-card__tag">{destination.region}</p>
        <h3>{destination.title}</h3>
        <Link
          className="destination-card__cta"
          to={`/packages?destination=${encodeURIComponent(destination.title)}`}
        >
          <span>Explore packages</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default DestinationCard
