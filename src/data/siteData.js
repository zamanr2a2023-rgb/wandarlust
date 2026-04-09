import {
  BriefcaseBusiness,
  Compass,
  Crown,
  Gem,
  Globe2,
  Heart,
  Landmark,
  Luggage,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Stars,
  TentTree,
  Waves,
} from 'lucide-react'

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Tour Packages', path: '/packages' },
  { label: 'Services', path: '/services' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Journal', path: '/journal' },
  { label: 'Contact', path: '/contact' },
]

export const trustStatements = [
  'Tailor-Made Luxury Journeys',
  'Private Tours & Honeymoons',
  'Concierge-Level Travel Planning',
]

export const destinations = [
  {
    id: 'amalfi-coast',
    title: 'Amalfi Coast',
    region: 'Mediterranean Escapes',
    description:
      'Cliffside villas, private Riva cruises, Michelin dining, and hidden beaches curated for elegant coastal living.',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'kyoto',
    title: 'Kyoto',
    region: 'Cultural Icons',
    description:
      'Tea ceremonies, temple mornings, ryokan stays, and artisan-led encounters through Japan’s timeless capital.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'maldives',
    title: 'Maldives',
    region: 'Ocean Hideaways',
    description:
      'Overwater sanctuaries, barefoot dinners, and yacht-chartered days designed for total privacy and romance.',
    image:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'marrakech',
    title: 'Marrakech',
    region: 'Desert Heritage',
    description:
      'Riads, desert glamping, curated souk access, and sensory-rich itineraries wrapped in North African elegance.',
    image:
      'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1200&q=80',
    featured: false,
  },
  {
    id: 'patagonia',
    title: 'Patagonia',
    region: 'Adventure Journeys',
    description:
      'Helicopter transfers, design lodges, and cinematic wilderness experiences for refined explorers.',
    image:
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80',
    featured: false,
  },
  {
    id: 'dubai',
    title: 'Dubai',
    region: 'Urban Prestige',
    description:
      'Skyline suites, desert drives, private shopping appointments, and after-hours city access.',
    image:
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
    featured: false,
  },
]

export const packages = [
  {
    slug: 'amalfi-royale-honeymoon',
    title: 'Amalfi Royale Honeymoon',
    category: 'Honeymoon',
    duration: '7 Nights / 8 Days',
    price: 'Starting from $9,800',
    destination: 'Amalfi Coast, Italy',
    highlights: [
      'Private sunset cruise',
      'Cliffside suite with plunge pool',
      'Couples spa ritual',
    ],
    summary:
      'An indulgent honeymoon through Ravello, Positano, and Capri with every transfer, table, and detail handled privately.',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80',
    featured: true,
    included: [
      'Luxury suite accommodations',
      'Daily breakfast and two signature dinners',
      'Private chauffeur and boat transfers',
      'Dedicated trip designer and in-destination concierge',
    ],
    excluded: ['International airfare', 'Travel insurance', 'Personal shopping'],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Naples and private transfer to Ravello',
        description:
          'A chauffeur meets you on arrival and escorts you to your cliffside hideaway for a candlelit welcome dinner.',
      },
      {
        day: 'Day 2',
        title: 'Ravello gardens and wellness reset',
        description:
          'Enjoy a guided garden walk, a leisurely lunch overlooking the sea, and a bespoke couples spa session.',
      },
      {
        day: 'Day 3',
        title: 'Positano coastal exploration',
        description:
          'Spend the day with a private guide discovering boutique ateliers, terraces, and hidden beach clubs.',
      },
      {
        day: 'Day 4',
        title: 'Capri by private boat',
        description:
          'Sail to Capri for a full-day yacht experience with champagne, swimming coves, and a sunset return.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    slug: 'kyoto-imperial-retreat',
    title: 'Kyoto Imperial Retreat',
    category: 'Private',
    duration: '6 Nights / 7 Days',
    price: 'Starting from $8,200',
    destination: 'Kyoto, Japan',
    highlights: [
      'Private tea master session',
      'Luxury ryokan experience',
      'Temple access before opening hours',
    ],
    summary:
      'A design-forward cultural journey through Kyoto with rare access, serene stays, and intuitive concierge care.',
    image:
      'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1600&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1800&q=80',
    featured: true,
    included: [
      'Boutique luxury accommodations',
      'Private English-speaking guide',
      'Two exclusive cultural experiences',
      'Arrival transfers and rail coordination',
    ],
    excluded: ['Flights', 'Visa fees', 'Optional tasting menu upgrade'],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival and lantern-lit welcome',
        description:
          'Settle into your ryokan with a kaiseki dinner and a quiet evening beside a private garden courtyard.',
      },
      {
        day: 'Day 2',
        title: 'Temples and traditions',
        description:
          'Visit Kyoto’s iconic shrines with early entry before the crowds, then enjoy a tea ceremony led by a master host.',
      },
      {
        day: 'Day 3',
        title: 'Artisan Kyoto',
        description:
          'Meet textile makers, ceramic artists, and calligraphers for intimate studio visits across the city.',
      },
      {
        day: 'Day 4',
        title: 'Arashiyama and river scenery',
        description:
          'Travel to Arashiyama for bamboo groves, scenic cruising, and a refined riverside lunch.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1526481280695-3c4691a33265?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    slug: 'maldives-private-sanctuary',
    title: 'Maldives Private Sanctuary',
    category: 'Luxury',
    duration: '5 Nights / 6 Days',
    price: 'Starting from $11,400',
    destination: 'North Male Atoll, Maldives',
    highlights: [
      'Overwater villa with butler',
      'Private sandbank dining',
      'Sunset yacht charter',
    ],
    summary:
      'A restorative ocean escape crafted for couples, VIP clients, and milestone celebrations.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1800&q=80',
    featured: true,
    included: [
      'Seaplane transfers',
      'Half-board dining plan',
      'Villa host service',
      'Daily wellness and water activities credit',
    ],
    excluded: ['Alcoholic beverage package', 'Scuba certification', 'Travel insurance'],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Seaplane arrival and barefoot luxury check-in',
        description:
          'Arrive by seaplane, settle into your villa, and unwind with a floating champagne welcome.',
      },
      {
        day: 'Day 2',
        title: 'Ocean wellness and reef discovery',
        description:
          'Enjoy a guided snorkel, an oceanfront massage, and a slow afternoon on your private deck.',
      },
      {
        day: 'Day 3',
        title: 'Private sandbank escape',
        description:
          'A speedboat whisks you to a secluded sandbank for a curated lunch and photography session.',
      },
      {
        day: 'Day 4',
        title: 'Yacht sunset and chef’s tasting',
        description:
          'Sail through the atoll at golden hour before a multi-course tasting under the stars.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    slug: 'patagonia-signature-expedition',
    title: 'Patagonia Signature Expedition',
    category: 'Adventure',
    duration: '9 Nights / 10 Days',
    price: 'Starting from $12,600',
    destination: 'Patagonia, Chile & Argentina',
    highlights: [
      'Luxury wilderness lodge circuit',
      'Guided glacier experiences',
      'Helicopter scenic transfer',
    ],
    summary:
      'A high-touch expedition for travelers who want the drama of Patagonia with refined logistics and comfort.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=80',
    featured: false,
    included: [
      'All internal luxury transfers',
      'Expert naturalist guides',
      'Boutique lodge stays',
      'Select immersive adventure activities',
    ],
    excluded: ['International flights', 'Equipment upgrades', 'Personal trekking gear'],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival and lodge immersion',
        description:
          'Begin in a remote design lodge with panoramic views, fine dining, and a guide-led orientation.',
      },
      {
        day: 'Day 2',
        title: 'Patagonian landscapes by land and air',
        description:
          'Combine scenic overland exploration with a helicopter transfer over glaciers and peaks.',
      },
      {
        day: 'Day 3',
        title: 'Glacier navigation',
        description:
          'Take a small-group expedition boat through pristine fjords followed by a curated tasting menu.',
      },
      {
        day: 'Day 4',
        title: 'Tailored activity day',
        description:
          'Choose from guided hiking, horseback exploration, or photography-led routes based on your pace.',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    ],
  },
]

export const services = [
  { title: 'Private Travel Design', description: 'Bespoke itineraries built around your pace, style, and moments that matter most.', icon: Compass },
  { title: 'Honeymoon Curation', description: 'Romantic journeys with secluded stays, surprise experiences, and seamless privacy.', icon: Heart },
  { title: 'VIP Concierge', description: 'Priority bookings, hard-to-access reservations, and on-trip support from start to finish.', icon: Crown },
  { title: 'Luxury Stays & Villas', description: 'Handpicked hotels, design-led resorts, and exclusive residences vetted for service and atmosphere.', icon: Gem },
  { title: 'Corporate Retreats', description: 'Elegant offsites and incentive travel with concierge logistics and elevated guest management.', icon: BriefcaseBusiness },
  { title: 'Travel Logistics & Visa Support', description: 'Complex travel coordination handled quietly behind the scenes so you only focus on the journey.', icon: ShieldCheck },
]

export const whyChooseUs = [
  { title: 'Custom Itinerary Design', icon: Sparkles },
  { title: 'VIP Support', icon: Crown },
  { title: 'Luxury Stays', icon: Landmark },
  { title: 'Private Guides', icon: MapPinned },
  { title: 'Seamless Booking', icon: Luggage },
  { title: 'Exclusive Experiences', icon: Stars },
]

export const travelStyles = [
  { title: 'Honeymoon Travel', icon: Heart },
  { title: 'Private Tours', icon: Crown },
  { title: 'Family Escapes', icon: Globe2 },
  { title: 'Corporate Retreats', icon: BriefcaseBusiness },
  { title: 'Luxury Beach Holidays', icon: Waves },
  { title: 'Adventure Journeys', icon: TentTree },
  { title: 'Visa & Travel Support', icon: ShieldCheck },
]

export const testimonials = [
  {
    quote:
      'Wanderlust Travel made our honeymoon feel impossibly effortless. Every dinner, transfer, and surprise was perfectly timed.',
    name: 'Sophia & Daniel',
    destination: 'Amalfi Coast',
  },
  {
    quote:
      'The concierge support was exceptional. We never had to ask twice, and the private access moments were unforgettable.',
    name: 'Nadia Rahman',
    destination: 'Kyoto',
  },
  {
    quote:
      'This was not a trip package. It was a fully designed experience that felt personal, elevated, and beautifully executed.',
    name: 'Ethan Morgan',
    destination: 'Maldives',
  },
]

export const processSteps = [
  { step: '01', title: 'Share your vision', description: 'Tell us how you like to travel, what you value most, and the mood you want your trip to hold.' },
  { step: '02', title: 'Receive a custom itinerary', description: 'Our designers build a tailored proposal with refined stays, experiences, and smart route planning.' },
  { step: '03', title: 'Confirm your journey', description: 'We finalize the details, secure reservations, and align every touchpoint before departure.' },
  { step: '04', title: 'Travel with confidence', description: 'From departure to return, your concierge remains available for support, changes, and special moments.' },
]

export const faqs = [
  {
    category: 'Booking',
    items: [
      {
        question: 'How far in advance should we begin planning?',
        answer:
          'For the best villa inventory and priority reservations, we recommend planning 3 to 6 months ahead. For festive periods and honeymoons, earlier is even better.',
      },
      {
        question: 'Do you offer fully custom itineraries?',
        answer:
          'Yes. Every proposal can be tailored around pace, travel style, dietary needs, celebration moments, and preferred hotels or airlines.',
      },
    ],
  },
  {
    category: 'Payment',
    items: [
      {
        question: 'How do deposits and final payments work?',
        answer:
          'Most journeys require a deposit to secure accommodation and experiences, with the balance due closer to departure. Timelines vary by destination and supplier.',
      },
      {
        question: 'Can you work within a target budget range?',
        answer:
          'Absolutely. We design around your budget range while protecting the quality, comfort, and signature moments that matter most.',
      },
    ],
  },
  {
    category: 'Cancellations',
    items: [
      {
        question: 'What is your cancellation policy?',
        answer:
          'Policies vary by hotel, villa, and experience partner. We clearly outline each component before confirmation so you can book with full visibility.',
      },
      {
        question: 'Do you recommend travel insurance?',
        answer:
          'Yes. We strongly recommend comprehensive travel insurance for medical coverage, trip protection, and unforeseen interruptions.',
      },
    ],
  },
  {
    category: 'Travel Assistance',
    items: [
      {
        question: 'Will someone support us while we are traveling?',
        answer:
          'Yes. Our concierge team remains available throughout your trip for schedule adjustments, reservations, and assistance on the ground.',
      },
      {
        question: 'Can you assist with visas and entry requirements?',
        answer:
          'We provide guidance and pre-travel support for visa steps, entry protocols, and destination-specific planning requirements.',
      },
    ],
  },
]

export const blogPosts = [
  {
    slug: 'the-art-of-slow-luxury-travel',
    title: 'The Art of Slow Luxury Travel',
    excerpt:
      'Why the most memorable itineraries leave room for atmosphere, ritual, and beautifully unhurried days.',
    category: 'Inspiration',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'best-destinations-for-private-honeymoons',
    title: 'Best Destinations for Private Honeymoons',
    excerpt:
      'From overwater sanctuaries to secluded cliffside suites, these escapes are designed for intimacy and ease.',
    category: 'Honeymoons',
    readTime: '7 min read',
    image:
      'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'how-vip-airport-services-change-the-journey',
    title: 'How VIP Airport Services Change the Journey',
    excerpt:
      'A closer look at fast-track arrivals, private lounges, and why the trip experience starts long before the hotel.',
    category: 'Travel Planning',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
  },
]

export const galleryItems = [
  {
    title: 'Ocean Private Beach Escapes',
    eyebrow: 'Ocean leisure',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Romantic Anniversary Dinners',
    eyebrow: 'Couples travel',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Cultural City Discoveries',
    eyebrow: 'Heritage journeys',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Family Coastal Holidays',
    eyebrow: 'Family escapes',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Honeymoon Retreats Resort',
    eyebrow: 'Romantic stays',
    image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Ocean Yacht & Island  Days ',
    eyebrow: 'VIP experiences',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Adventure Mountain Routes',
    eyebrow: 'Explorer moments',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    title: 'Wellness Pool Getaways',
    eyebrow: 'Retreats',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80',
  },
]

export const stats = [
  { value: '250+', label: 'Tailor-made journeys designed' },
  { value: '40+', label: 'Luxury destination partners' },
  { value: '98%', label: 'Client return and referral rate' },
]





