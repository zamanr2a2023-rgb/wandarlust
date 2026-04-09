import Reveal from './Reveal'

function PageHero({ eyebrow, title, description, image, compact = false, children }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''}`}>
      <div
        className="page-hero__media"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(7, 7, 7, 0.2), rgba(7, 7, 7, 0.85)), url(${image})` }}
      />
      <div className="container page-hero__content">
        <div className="page-hero__copy">
          <p className="section-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
      </div>
    </section>
  )
}

export default PageHero

