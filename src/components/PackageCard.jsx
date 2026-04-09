import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function PackageCard({ item }) {
  return (
    <article className="card package-card">
      <div
        className="card-media"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(15, 15, 15, 0.18), rgba(15, 15, 15, 0.74)), url(${item.image})` }}
      />
      <div className="card-content">
        <div className="package-card__meta">
          <span className="card-tag">{item.category}</span>
          <span>{item.duration}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <ul className="inline-list">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="package-card__footer">
          <strong>{item.price}</strong>
          <Link className="text-link package-card__link" to={`/packages/${item.slug}`} aria-label={`View details for ${item.title}`}>
            <span>View details</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default PackageCard
