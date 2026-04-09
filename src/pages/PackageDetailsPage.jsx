import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import GalleryGrid from '../components/GalleryGrid'
import PackageCard from '../components/PackageCard'
import InquiryForm from '../components/InquiryForm'
import { packages } from '../data/siteData'
import NotFoundPage from './NotFoundPage'

function PackageDetailsPage() {
  const { slug } = useParams()
  const currentPackage = packages.find((item) => item.slug === slug)

  if (!currentPackage) {
    return <NotFoundPage />
  }

  const relatedPackages = packages.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={currentPackage.category}
        title={currentPackage.title}
        description={`${currentPackage.destination} • ${currentPackage.duration} • ${currentPackage.price}`}
        image={currentPackage.heroImage}
      >
        <div className="button-row">
          <Link className="button button--primary" to="/contact">
            Inquire About This Journey
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split-layout split-layout--top">
          <Reveal className="split-layout__content">
            <SectionHeading eyebrow="Overview" title={currentPackage.summary} />
            <div className="detail-columns">
              <div className="detail-card">
                <h3>Included</h3>
                <ul className="stack-list">
                  {currentPackage.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-card">
                <h3>Excluded</h3>
                <ul className="stack-list">
                  {currentPackage.excluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="split-layout__media" delay={0.1}>
            <div className="detail-card detail-card--accent">
              <p className="section-eyebrow">Journey snapshot</p>
              <h3>{currentPackage.destination}</h3>
              <p>{currentPackage.price}</p>
              <p>{currentPackage.duration}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading eyebrow="Day-by-day itinerary" title="A refined pacing of highlights, privacy, and memorable details." />
          <div className="timeline">
            {currentPackage.itinerary.map((item, index) => (
              <Reveal key={item.day} className="timeline-item" delay={index * 0.08}>
                <span>{item.day}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Gallery" title="Mood, scenery, and the visual tone of the experience." />
          <Reveal>
            <GalleryGrid images={currentPackage.gallery} />
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split-layout split-layout--top">
          <Reveal className="split-layout__content">
            <SectionHeading
              eyebrow="Private inquiry"
              title="Have this journey tailored around your dates, preferences, and travel style."
            />
          </Reveal>
          <Reveal className="split-layout__media" delay={0.1}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Related packages" title="More journeys with a similar luxury point of view." />
          <div className="grid grid--3">
            {relatedPackages.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.08}>
                <PackageCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default PackageDetailsPage

