import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import BlogCard from '../components/BlogCard'
import { blogPosts } from '../data/siteData'

function BlogPage() {
  const [featuredPost, ...restPosts] = blogPosts

  return (
    <>
      <PageHero
        eyebrow="Travel journal"
        title="Editorial travel stories, destination insight, and elegant planning inspiration."
        description="A premium content layer designed for future blog or CMS integration."
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Featured article" title={featuredPost.title} description={featuredPost.excerpt} />
          <Reveal className="featured-article">
            <div
              className="featured-article__image"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(16, 16, 16, 0.12), rgba(16, 16, 16, 0.62)), url(${featuredPost.image})`,
              }}
            />
            <div className="featured-article__content">
              <p className="card-tag">{featuredPost.category}</p>
              <h3>{featuredPost.title}</h3>
              <p>{featuredPost.excerpt}</p>
              <span>{featuredPost.readTime}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="grid grid--3">
            {restPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default BlogPage

