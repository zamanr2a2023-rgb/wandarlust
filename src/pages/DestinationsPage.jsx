import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import DestinationCard from '../components/DestinationCard'
import { destinations } from '../data/siteData'

function DestinationsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', ...new Set(destinations.map((item) => item.region))]

  const filteredDestinations = useMemo(() => {
    if (activeFilter === 'All') return destinations
    return destinations.filter((item) => item.region === activeFilter)
  }, [activeFilter])

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="A collection of places selected for beauty, depth, and unmistakable arrival energy."
        description="Explore some of our most requested luxury destinations and use them as a starting point for your custom itinerary."
        image="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="section">
        <div className="container">
          <div className="filter-row" role="tablist" aria-label="Destination categories">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-chip ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid--3">
            {filteredDestinations.map((destination, index) => (
              <Reveal key={destination.id} delay={index * 0.08}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default DestinationsPage

