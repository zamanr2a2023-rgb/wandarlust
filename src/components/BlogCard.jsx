function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <div
        className="blog-card__image"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(16, 16, 16, 0.12), rgba(16, 16, 16, 0.65)), url(${post.image})` }}
      />
      <div className="blog-card__content">
        <div className="package-card__meta">
          <span className="card-tag">{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  )
}

export default BlogCard

