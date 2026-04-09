import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { services, processSteps } from '../data/siteData'

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full-spectrum luxury travel planning for clients who want ease without compromise."
        description="From high-touch itinerary design to concierge support and destination logistics, every service is built to make the journey feel seamless."
        image="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we offer"
            title="A premium service mix designed around access, personalization, and calm execution."
          />
          <div className="grid grid--3">
            {services.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <ServiceCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Benefits"
            title="The value is not only where you go, but how supported and well-considered the entire journey feels."
          />
          <div className="grid grid--4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} className="process-card" delay={index * 0.08}>
                <span>{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ServicesPage

