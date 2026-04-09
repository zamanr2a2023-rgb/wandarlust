import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import DestinationCard from '../components/DestinationCard'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import GalleryGrid from '../components/GalleryGrid'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import {
  destinations,
  faqs,
  galleryItems,
  processSteps,
  stats,
  testimonials,
  travelStyles,
  trustStatements,
  whyChooseUs,
} from '../data/siteData'

function HomePage() {
  const featuredDestinations = destinations.filter((item) => item.featured)

  return (
    <div className="landing-page">
      <section className="hero">
        <div
          className="hero__media"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(5, 5, 5, 0.26), rgba(5, 5, 5, 0.78)), url(https://images.unsplash.com/photo-1493875403763-d593290285b0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8)',
          }}
        />
        <div className="container hero__layout">
          <div className="hero__copy landing-hero-copy">
            <p className="section-eyebrow landing-animate landing-animate--1">Dark Luxury Editorial Travel</p>
            <h1 className="landing-animate landing-animate--2">
              Curated journeys for elite travelers who value beauty, privacy.
            </h1>
            <p className="landing-animate landing-animate--3">
              Wanderlust Travel crafts cinematic itineraries, refined honeymoons, custom tours, and concierge-led
              escapes across the world’s most compelling destinations.
            </p>
            <div className="button-row landing-animate landing-animate--4">
              <Link className="button button--primary" to="/contact">
                Plan Your Journey
              </Link>
              <Link className="button button--secondary" to="/destinations">
                Explore Destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-strip__grid">
          {trustStatements.map((statement, index) => (
            <div
              key={statement}
              className={`trust-strip__item landing-animate landing-animate--${Math.min(index + 2, 5)}`}
            >
              <p>{statement}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured destinations"
            title="Places selected for atmosphere, rarity, and unforgettable arrival moments."
            description="Each destination is chosen for the kind of story it can hold, then shaped around the way you love to travel."
          />
          <div className="grid grid--3">
            {featuredDestinations.map((destination, index) => (
              <div key={destination.id} className="landing-rise" style={{ animationDelay: `${0.08 * (index + 1)}s` }}>
                <DestinationCard destination={destination} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Wanderlust Travel"
            title="Quiet confidence, elevated service, and flawless coordination."
            description="Every itinerary is supported by destination knowledge, preferred partners, and concierge care that stays present without feeling intrusive."
          />
          <div className="icon-grid">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="icon-card landing-rise"
                  style={{ animationDelay: `${0.06 * (index + 1)}s` }}
                >
                  <Icon size={22} />
                  <h3>{item.title}</h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--split">
        <div className="container split-layout">
          <div className="split-layout__media landing-rise" style={{ animationDelay: '0.08s' }}>
            <div
              className="feature-image feature-image--tall"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, rgba(12, 12, 12, 0.1), rgba(12, 12, 12, 0.34)), url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80)',
              }}
            />
          </div>
          <div className="split-layout__content landing-rise" style={{ animationDelay: '0.16s' }}>
            <p className="section-eyebrow">About Wanderlust Travel</p>
            <h2>An editorial approach to private travel planning.</h2>
            <p>
              We believe luxury is not excess. It is clarity, care, timing, and the confidence that every touchpoint
              has been intentionally chosen. Our designers shape journeys that feel deeply personal and gracefully
              effortless.
            </p>
            <div className="stats-row">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <Link className="button button--secondary" to="/about">
              Discover Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Travel styles"
            title="Journeys tailored to the mood, moment, and people involved."
            description="From intimate honeymoons to executive retreats, every style is supported with premium planning and destination expertise."
          />
          <div className="grid grid--4">
            {travelStyles.map((item, index) => (
              <div key={item.title} className="landing-rise" style={{ animationDelay: `${0.05 * (index + 1)}s` }}>
                <ServiceCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Client reflections"
            title="Trusted by travelers who expect discretion, taste, and reliable execution."
            align="center"
          />
          <div className="grid grid--3">
            {testimonials.map((item, index) => (
              <div key={item.name} className="landing-rise" style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gallery section--gallery-full">
        <div className="gallery-shell">
          <div className="container gallery-heading-wrap">
            <SectionHeading
              eyebrow="Immersive visuals"
              title="A visual language of stillness, scale, and extraordinary places."
              description="Imagery can be replaced later with original brand assets or CMS-driven galleries."
            />
          </div>
          <div className="landing-rise" style={{ animationDelay: '0.12s' }}>
            <GalleryGrid items={galleryItems} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="A simple process, elevated by human attention."
          />
          <div className="grid grid--4">
            {processSteps.map((step, index) => (
              <div
                key={step.step}
                className="process-card landing-rise"
                style={{ animationDelay: `${0.08 * (index + 1)}s` }}
              >
                <span>{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Frequently asked"
            title="Clear answers for planning, payments, and travel confidence."
          />
          <div className="landing-rise" style={{ animationDelay: '0.1s' }}>
            <FAQAccordion groups={faqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}

export default HomePage
