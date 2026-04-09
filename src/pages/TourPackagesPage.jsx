import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import PackageCard from '../components/PackageCard'
import { packages } from '../data/siteData'

function TourPackagesPage() {
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState('All')
  const destinationQuery = searchParams.get('destination')
  const categories = ['All', ...new Set(packages.map((item) => item.category))]

  const filteredPackages = useMemo(() => {
    let results = packages

    if (category !== 'All') {
      results = results.filter((item) => item.category === category)
    }

    if (destinationQuery) {
      const normalizedDestination = destinationQuery.toLowerCase()
      results = results.filter((item) => item.destination.toLowerCase().includes(normalizedDestination))
    }

    return results
  }, [category, destinationQuery])

  return (
    <>
      <PageHero
        eyebrow="Tour packages"
        title="Signature journeys that can be booked as designed or tailored into something entirely your own."
        description="Browse premium itineraries across honeymoon, private, family, luxury, and adventure travel styles."
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="section">
        <div className="container">
          <div className="filter-row" role="tablist" aria-label="Package categories">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-chip ${category === item ? 'is-active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {destinationQuery ? (
            <p className="section-eyebrow section-eyebrow--spaced">Showing journeys for {destinationQuery}</p>
          ) : null}

          <div className="grid grid--3">
            {filteredPackages.map((item, index) => (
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

export default TourPackagesPage
