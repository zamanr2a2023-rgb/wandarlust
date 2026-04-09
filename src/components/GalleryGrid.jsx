function GalleryGrid({ items }) {
  return (
    <div className="gallery-grid">
      {items.map((item, index) => (
        <article key={item.title} className={`gallery-card gallery-card--${(index % 5) + 1}`}>
          <div
            className="gallery-card__image"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(18, 18, 18, 0.04), rgba(18, 18, 18, 0.18)), url(${item.image})`,
            }}
          />
          <div className="gallery-card__content">
            <p className="gallery-card__eyebrow">{item.eyebrow}</p>
            <h3>{item.title}</h3>
          </div>
        </article>
      ))}
    </div>
  )
}

export default GalleryGrid
