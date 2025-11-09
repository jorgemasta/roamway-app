import { City, Tour, POI } from "@/models/types"

/**
 * Mock audio URLs - in production these would be CDN URLs
 * For MVP, we'll use placeholder URLs that can be replaced with actual audio files
 */
const MOCK_AUDIO_BASE = "https://cdn.roamway.app/audio"
const MOCK_AUDIO = "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3"

/**
 * Mock Cities
 */
export const MOCK_CITIES: City[] = [
  {
    id: "barcelona",
    name: "Barcelona",
    country: "Spain",
    coverUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded",
    tourIds: ["barcelona-gaudi", "barcelona-gothic", "barcelona-beach"],
    description: "A vibrant Mediterranean city known for its art, architecture, and beaches",
  },
  {
    id: "madrid",
    name: "Madrid",
    country: "Spain",
    coverUrl: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4",
    tourIds: ["madrid-royal", "madrid-art"],
    description: "Spain's elegant capital with world-class museums and royal palaces",
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    coverUrl: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a",
    tourIds: ["lisbon-historic", "lisbon-tram"],
    description: "A charming coastal capital with colorful tiles, historic trams, and fado music",
  },
]

/**
 * Mock Tours
 */
export const MOCK_TOURS: Tour[] = [
  // Barcelona Tours
  {
    id: "barcelona-gaudi",
    cityId: "barcelona",
    title: "Gaudí Essentials",
    summary: "Explore the masterpieces of Antoni Gaudí, from Sagrada Família to Park Güell",
    durationMin: 45,
    defaultPoiOrder: [
      "poi-sagrada-familia",
      "poi-casa-batllo",
      "poi-casa-mila",
      "poi-park-guell",
      "poi-casa-vicens",
    ],
    premium: false,
    coverUrl: "https://images.unsplash.com/photo-1561151818-8e6d204e6f59",
    languageCodes: ["en", "es"],
    rating: 5.0,
    reviewCount: 1234,
    price: 4.99,
    purchased: false,
  },
  {
    id: "barcelona-gothic",
    cityId: "barcelona",
    title: "Gothic Quarter Secrets",
    summary: "Wander through medieval streets and discover hidden plazas in the Gothic Quarter",
    durationMin: 35,
    defaultPoiOrder: [
      "poi-cathedral",
      "poi-placa-sant-jaume",
      "poi-placa-reial",
      "poi-jewish-quarter",
    ],
    premium: true,
    coverUrl: "https://images.unsplash.com/photo-1562883676-8c7feb83f09b",
    languageCodes: ["en", "es"],
    rating: 4.8,
    reviewCount: 856,
    price: 9.99,
    purchased: false,
  },
  {
    id: "barcelona-beach",
    cityId: "barcelona",
    title: "Beach & Barceloneta",
    summary: "From Olympic Port to the seafood taverns of Barceloneta",
    durationMin: 30,
    defaultPoiOrder: ["poi-barceloneta-beach", "poi-olympic-port", "poi-w-hotel"],
    premium: true,
    coverUrl: "https://images.unsplash.com/photo-1628541289614-b70c327da0bf",
    languageCodes: ["en", "es"],
    rating: 4.7,
    reviewCount: 432,
    price: 9.99,
    purchased: false,
  },

  // Madrid Tours
  {
    id: "madrid-royal",
    cityId: "madrid",
    title: "Royal Madrid",
    summary: "Discover the grandeur of Madrid's Royal Palace and historic center",
    durationMin: 40,
    defaultPoiOrder: ["poi-royal-palace", "poi-almudena", "poi-plaza-mayor", "poi-puerta-del-sol"],
    premium: false,
    coverUrl: "https://images.unsplash.com/photo-1543783207-ec64e4d95325",
    languageCodes: ["en", "es"],
    rating: 4.9,
    reviewCount: 2103,
    price: 9.99,
    purchased: true,
    purchasedAt: "2025-01-01",
  },
  {
    id: "madrid-art",
    cityId: "madrid",
    title: "Art Triangle",
    summary: "The Prado, Reina Sofía, and Thyssen museums - Madrid's golden art mile",
    durationMin: 50,
    defaultPoiOrder: ["poi-prado", "poi-reina-sofia", "poi-thyssen", "poi-retiro-park"],
    premium: true,
    coverUrl: "https://images.unsplash.com/photo-1566041510639-8d95a2490bfb",
    languageCodes: ["en", "es"],
    rating: 4.6,
    reviewCount: 678,
    price: 9.99,
    purchased: false,
  },

  // Lisbon Tours
  {
    id: "lisbon-historic",
    cityId: "lisbon",
    title: "Historic Lisbon",
    summary: "From Belém Tower to the Age of Discoveries",
    durationMin: 45,
    defaultPoiOrder: ["poi-belem-tower", "poi-jeronimos", "poi-discoveries", "poi-pasteis-belem"],
    premium: true,
    coverUrl: "https://images.unsplash.com/photo-1525207934214-58e69a8f8a3e",
    languageCodes: ["en", "es"],
    rating: 4.8,
    reviewCount: 1456,
    price: 9.99,
    purchased: false,
  },
  {
    id: "lisbon-tram",
    cityId: "lisbon",
    title: "Tram 28 Journey",
    summary: "Ride the iconic yellow tram through Lisbon's historic neighborhoods",
    durationMin: 35,
    defaultPoiOrder: ["poi-graca-viewpoint", "poi-alfama", "poi-se-cathedral", "poi-baixa"],
    premium: true,
    coverUrl: "https://images.unsplash.com/photo-1697610524603-2717e66deeef",
    languageCodes: ["en", "es"],
    rating: 4.5,
    reviewCount: 289,
    price: 9.99,
    purchased: false,
  },
]

/**
 * Mock POIs (Points of Interest)
 */
export const MOCK_POIS: POI[] = [
  // Barcelona - Gaudí Tour POIs
  {
    id: "poi-sagrada-familia",
    tourId: "barcelona-gaudi",
    title: "Sagrada Família",
    summary:
      "Gaudí's unfinished masterpiece, a symbol of Barcelona and one of the world's most unique basilicas",
    audioUrl: MOCK_AUDIO,
    durationSec: 420, // 7 minutes
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded",
    transcript: "Welcome to the Sagrada Família, Antoni Gaudí's masterpiece...",
    latitude: 41.4036,
    longitude: 2.1744,
    address: "Carrer de Mallorca, 401, Barcelona",
  },
  {
    id: "poi-casa-batllo",
    tourId: "barcelona-gaudi",
    title: "Casa Batlló",
    summary:
      "The dragon-inspired facade and organic forms make this one of Gaudí's most imaginative works",
    audioUrl: MOCK_AUDIO,
    durationSec: 300, // 5 minutes
    imageUrl: "https://images.unsplash.com/photo-1563820779-3c413a2c6b43",
    latitude: 41.3916,
    longitude: 2.1649,
    address: "Passeig de Gràcia, 43, Barcelona",
  },
  {
    id: "poi-casa-mila",
    tourId: "barcelona-gaudi",
    title: "Casa Milà (La Pedrera)",
    summary: "The stone quarry building with undulating facades and surreal rooftop sculptures",
    audioUrl: MOCK_AUDIO,
    durationSec: 360, // 6 minutes
    imageUrl: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216",
    latitude: 41.3954,
    longitude: 2.1619,
    address: "Passeig de Gràcia, 92, Barcelona",
  },
  {
    id: "poi-park-guell",
    tourId: "barcelona-gaudi",
    title: "Park Güell",
    summary: "A colorful park with mosaic-covered structures and panoramic views of Barcelona",
    audioUrl: MOCK_AUDIO,
    durationSec: 480, // 8 minutes
    imageUrl: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4",
    latitude: 41.4145,
    longitude: 2.1527,
    address: "Carrer d'Olot, Barcelona",
  },
  {
    id: "poi-casa-vicens",
    tourId: "barcelona-gaudi",
    title: "Casa Vicens",
    summary:
      "Gaudí's first major work, showcasing his early style with vibrant colors and geometric patterns",
    audioUrl: MOCK_AUDIO,
    durationSec: 240, // 4 minutes
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded",
    latitude: 41.4034,
    longitude: 2.1504,
    address: "Carrer de les Carolines, 20-26, Barcelona",
  },

  // Barcelona - Gothic Quarter POIs
  {
    id: "poi-cathedral",
    tourId: "barcelona-gothic",
    title: "Barcelona Cathedral",
    summary: "The city's Gothic masterpiece, with stunning architecture and a peaceful cloister",
    audioUrl: MOCK_AUDIO,
    durationSec: 360,
    imageUrl: "https://images.unsplash.com/photo-1562883676-8c7feb83f09b",
    latitude: 41.384,
    longitude: 2.176,
    address: "Pla de la Seu, Barcelona",
  },
  {
    id: "poi-placa-sant-jaume",
    tourId: "barcelona-gothic",
    title: "Plaça Sant Jaume",
    summary: "The political heart of Barcelona, home to City Hall and the Generalitat",
    audioUrl: MOCK_AUDIO,
    durationSec: 300,
    latitude: 41.3828,
    longitude: 2.1767,
    address: "Plaça Sant Jaume, Barcelona",
  },
  {
    id: "poi-placa-reial",
    tourId: "barcelona-gothic",
    title: "Plaça Reial",
    summary:
      "A beautiful neoclassical square with palm trees, lampposts designed by Gaudí, and vibrant nightlife",
    audioUrl: MOCK_AUDIO,
    durationSec: 280,
    latitude: 41.3797,
    longitude: 2.1746,
    address: "Plaça Reial, Barcelona",
  },
  {
    id: "poi-jewish-quarter",
    tourId: "barcelona-gothic",
    title: "Jewish Quarter (El Call)",
    summary: "Discover the medieval Jewish quarter with its narrow streets and rich history",
    audioUrl: MOCK_AUDIO,
    durationSec: 320,
    latitude: 41.3833,
    longitude: 2.1758,
    address: "Carrer de Sant Domènec del Call, Barcelona",
  },

  // Barcelona - Beach Tour POIs
  {
    id: "poi-barceloneta-beach",
    tourId: "barcelona-beach",
    title: "Barceloneta Beach",
    summary:
      "The city's most famous beach, perfect for sunbathing and enjoying Mediterranean vibes",
    audioUrl: MOCK_AUDIO,
    durationSec: 420,
    latitude: 41.3793,
    longitude: 2.1896,
    address: "Platja de la Barceloneta, Barcelona",
  },
  {
    id: "poi-olympic-port",
    tourId: "barcelona-beach",
    title: "Olympic Port",
    summary: "Built for the 1992 Olympics, now a vibrant marina with restaurants and nightlife",
    audioUrl: MOCK_AUDIO,
    durationSec: 360,
    latitude: 41.3869,
    longitude: 2.1965,
    address: "Port Olímpic, Barcelona",
  },
  {
    id: "poi-w-hotel",
    tourId: "barcelona-beach",
    title: "W Hotel & Modern Barcelona",
    summary: "The iconic sail-shaped hotel marking Barcelona's modern waterfront transformation",
    audioUrl: MOCK_AUDIO,
    durationSec: 300,
    latitude: 41.3687,
    longitude: 2.1906,
    address: "Plaça de la Rosa dels Vents, 1, Barcelona",
  },

  // Madrid - Royal Tour POIs
  {
    id: "poi-royal-palace",
    tourId: "madrid-royal",
    title: "Royal Palace of Madrid",
    summary: "Europe's largest royal palace, showcasing Spanish grandeur and opulent interiors",
    audioUrl: MOCK_AUDIO,
    durationSec: 480,
    latitude: 40.4179,
    longitude: -3.7142,
    address: "Calle de Bailén, Madrid",
  },
  {
    id: "poi-almudena",
    tourId: "madrid-royal",
    title: "Almudena Cathedral",
    summary: "Madrid's main cathedral, a blend of Gothic and modern styles facing the Royal Palace",
    audioUrl: MOCK_AUDIO,
    durationSec: 300,
    latitude: 40.4158,
    longitude: -3.7147,
    address: "Calle de Bailén, 10, Madrid",
  },
  {
    id: "poi-plaza-mayor",
    tourId: "madrid-royal",
    title: "Plaza Mayor",
    summary: "The grand central square, a hub of Madrid's historic center with arcades and cafes",
    audioUrl: MOCK_AUDIO,
    durationSec: 360,
    latitude: 40.4155,
    longitude: -3.7074,
    address: "Plaza Mayor, Madrid",
  },
  {
    id: "poi-puerta-del-sol",
    tourId: "madrid-royal",
    title: "Puerta del Sol",
    summary: "The symbolic center of Spain, where the clock marks New Year's Eve celebrations",
    audioUrl: MOCK_AUDIO,
    durationSec: 300,
    latitude: 40.4169,
    longitude: -3.7035,
    address: "Puerta del Sol, Madrid",
  },

  // Madrid - Art Tour POIs
  {
    id: "poi-prado",
    tourId: "madrid-art",
    title: "Museo del Prado",
    summary:
      "One of the world's greatest art museums, home to masterpieces by Velázquez, Goya, and El Greco",
    audioUrl: MOCK_AUDIO,
    durationSec: 600,
    latitude: 40.4138,
    longitude: -3.6921,
    address: "Paseo del Prado, Madrid",
  },
  {
    id: "poi-reina-sofia",
    tourId: "madrid-art",
    title: "Museo Reina Sofía",
    summary: "Modern art museum featuring Picasso's Guernica and works by Dalí and Miró",
    audioUrl: MOCK_AUDIO,
    durationSec: 540,
    latitude: 40.4088,
    longitude: -3.6947,
    address: "Calle de Santa Isabel, 52, Madrid",
  },
  {
    id: "poi-thyssen",
    tourId: "madrid-art",
    title: "Museo Thyssen-Bornemisza",
    summary: "A comprehensive art collection spanning from the Middle Ages to contemporary works",
    audioUrl: MOCK_AUDIO,
    durationSec: 480,
    latitude: 40.416,
    longitude: -3.6945,
    address: "Paseo del Prado, 8, Madrid",
  },
  {
    id: "poi-retiro-park",
    tourId: "madrid-art",
    title: "Retiro Park",
    summary: "Madrid's green oasis with a crystal palace, boating lake, and peaceful gardens",
    audioUrl: MOCK_AUDIO,
    durationSec: 420,
    latitude: 40.4152,
    longitude: -3.6844,
    address: "Plaza de la Independencia, 7, Madrid",
  },

  // Lisbon - Historic Tour POIs
  {
    id: "poi-belem-tower",
    tourId: "lisbon-historic",
    title: "Belém Tower",
    summary: "A 16th-century fortress tower, symbol of Portugal's Age of Discoveries",
    audioUrl: MOCK_AUDIO,
    durationSec: 420,
    latitude: 38.6916,
    longitude: -9.216,
    address: "Av. Brasília, Lisbon",
  },
  {
    id: "poi-jeronimos",
    tourId: "lisbon-historic",
    title: "Jerónimos Monastery",
    summary:
      "A stunning Manueline-style monastery, UNESCO World Heritage site and resting place of Vasco da Gama",
    audioUrl: MOCK_AUDIO,
    durationSec: 480,
    latitude: 38.6979,
    longitude: -9.2061,
    address: "Praça do Império, Lisbon",
  },
  {
    id: "poi-discoveries",
    tourId: "lisbon-historic",
    title: "Monument to the Discoveries",
    summary: "A striking monument honoring Portugal's explorers and their maritime achievements",
    audioUrl: MOCK_AUDIO,
    durationSec: 360,
    latitude: 38.6936,
    longitude: -9.2057,
    address: "Av. Brasília, Lisbon",
  },
  {
    id: "poi-pasteis-belem",
    tourId: "lisbon-historic",
    title: "Pastéis de Belém",
    summary: "The original bakery serving Portugal's famous custard tarts since 1837",
    audioUrl: MOCK_AUDIO,
    durationSec: 240,
    latitude: 38.6975,
    longitude: -9.2033,
    address: "Rua de Belém, 84-92, Lisbon",
  },

  // Lisbon - Tram Tour POIs
  {
    id: "poi-graca-viewpoint",
    tourId: "lisbon-tram",
    title: "Graça Viewpoint",
    summary:
      "One of Lisbon's best viewpoints, offering panoramic views of the city and Tagus River",
    audioUrl: MOCK_AUDIO,
    durationSec: 360,
    latitude: 38.7163,
    longitude: -9.1302,
    address: "Largo da Graça, Lisbon",
  },
  {
    id: "poi-alfama",
    tourId: "lisbon-tram",
    title: "Alfama District",
    summary:
      "Lisbon's oldest neighborhood with narrow streets, fado music, and authentic local life",
    audioUrl: MOCK_AUDIO,
    durationSec: 480,
    latitude: 38.7131,
    longitude: -9.1293,
    address: "Alfama, Lisbon",
  },
  {
    id: "poi-se-cathedral",
    tourId: "lisbon-tram",
    title: "Sé Cathedral",
    summary: "Lisbon's oldest church, a Romanesque cathedral dating back to the 12th century",
    audioUrl: MOCK_AUDIO,
    durationSec: 300,
    latitude: 38.7098,
    longitude: -9.1326,
    address: "Largo da Sé, Lisbon",
  },
  {
    id: "poi-baixa",
    tourId: "lisbon-tram",
    title: "Baixa District",
    summary:
      "The elegant downtown district rebuilt after the 1755 earthquake with grand squares and shopping streets",
    audioUrl: MOCK_AUDIO,
    durationSec: 360,
    latitude: 38.7115,
    longitude: -9.1391,
    address: "Baixa, Lisbon",
  },
]

/**
 * Helper functions to get data
 */
export const getCityById = (cityId: string): City | undefined => {
  return MOCK_CITIES.find((city) => city.id === cityId)
}

export const getTourById = (tourId: string): Tour | undefined => {
  return MOCK_TOURS.find((tour) => tour.id === tourId)
}

export const getPoiById = (poiId: string): POI | undefined => {
  return MOCK_POIS.find((poi) => poi.id === poiId)
}

export const getToursByCity = (cityId: string): Tour[] => {
  return MOCK_TOURS.filter((tour) => tour.cityId === cityId)
}

export const getPoisByTour = (tourId: string): POI[] => {
  return MOCK_POIS.filter((poi) => poi.tourId === tourId)
}

export const getPoisByIds = (poiIds: string[]): POI[] => {
  return poiIds.map((id) => getPoiById(id)).filter(Boolean) as POI[]
}
