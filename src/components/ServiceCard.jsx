function ServiceCard({ item }) {
  const Icon = item.icon

  return (
    <article className="service-card">
      <div className="service-card__icon">
        <Icon size={22} />
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  )
}

export default ServiceCard

