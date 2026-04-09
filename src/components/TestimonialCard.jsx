function TestimonialCard({ item }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-stars" aria-label="5 star review">
        {'?????'}
      </div>
      <p className="testimonial-quote">“{item.quote}”</p>
      <div>
        <strong>{item.name}</strong>
        <p>{item.destination}</p>
      </div>
    </article>
  )
}

export default TestimonialCard

