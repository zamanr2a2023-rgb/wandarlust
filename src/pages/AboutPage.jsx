import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { services, stats } from '../data/siteData'
import ServiceCard from '../components/ServiceCard'

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Luxury travel planning shaped by discernment, warmth, and detail."
        description="Wanderlust Travel was built for clients who want more than reservations. We create journeys with narrative, polish, and calm confidence."
        image="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="section">
        <div className="container split-layout">
          <Reveal className="split-layout__content">
            <SectionHeading
              eyebrow="Brand story"
              title="We curate journeys that feel considered from the first conversation to the final arrival home."
              description="Our planning philosophy is rooted in personalization, emotional intelligence, and access to exceptional hospitality partners."
            />
            <p className="body-copy">
              Every itinerary begins with a conversation about atmosphere, pace, and the kind of memories you want to
              return with. From there, we create the right sequence of stays, moments, and support so the experience
              feels naturally luxurious rather than over-produced.
            </p>
          </Reveal>
          <Reveal className="split-layout__media" delay={0.1}>
            <div
              className="feature-image"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, rgba(10, 10, 10, 0.14), rgba(10, 10, 10, 0.28)), url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80)',
              }}
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="grid grid--2 editorial-grid">
            <Reveal className="editorial-card">
              <p className="section-eyebrow">Mission</p>
              <h3>To design extraordinary travel that feels effortless, intimate, and deeply aligned with each client.</h3>
            </Reveal>
            <Reveal className="editorial-card" delay={0.1}>
              <p className="section-eyebrow">Vision</p>
              <h3>To become the trusted luxury travel partner for discerning clients seeking beauty, privacy, and precision.</h3>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why clients trust us"
            title="Preferred partnerships, elegant communication, and strong operational follow-through."
          />
          <div className="stats-row stats-row--wide">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Service philosophy"
            title="Luxury should feel intuitive."
            description="That means anticipating needs, communicating clearly, and protecting the emotional tone of the journey."
          />
          <div className="grid grid--3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08}>
                <ServiceCard item={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <Reveal className="split-layout__media">
            <div
              className="feature-image"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, rgba(10, 10, 10, 0.1), rgba(10, 10, 10, 0.28)), url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80)',
              }}
            />
          </Reveal>
          <Reveal className="split-layout__content" delay={0.1}>
            <p className="section-eyebrow">Founder’s note</p>
            <h2>Travel should feel beautifully personal, not mass-produced.</h2>
            <p>
              Our team combines boutique attentiveness with luxury hospitality standards. We work closely with trusted
              local partners so every itinerary can hold both elegance and authenticity without compromise.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default AboutPage
