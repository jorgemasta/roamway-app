import { City, Tour, POI } from '@/types/models';

/**
 * Mock audio URLs - in production these would be CDN URLs
 * For MVP, we'll use placeholder URLs that can be replaced with actual audio files
 */
const MOCK_AUDIO_BASE = 'https://cdn.roamway.app/audio';

/**
 * Mock Cities
 */
export const MOCK_CITIES: City[] = [
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    coverUrl: 'https://images.unsplash.com/photo-1583422409516-2895a77efded',
    tourIds: ['barcelona-gaudi', 'barcelona-gothic', 'barcelona-beach'],
    description: 'A vibrant Mediterranean city known for its art, architecture, and beaches',
  },
  {
    id: 'madrid',
    name: 'Madrid',
    country: 'Spain',
    coverUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4',
    tourIds: ['madrid-royal', 'madrid-art'],
    description: 'Spain\'s elegant capital with world-class museums and royal palaces',
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    coverUrl: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a',
    tourIds: ['lisbon-historic', 'lisbon-tram'],
    description: 'A charming coastal capital with colorful tiles, historic trams, and fado music',
  },
];

/**
 * Mock Tours
 */
export const MOCK_TOURS: Tour[] = [
  // Barcelona Tours
  {
    id: 'barcelona-gaudi',
    cityId: 'barcelona',
    title: 'Gaudí Essentials',
    summary: 'Explore the masterpieces of Antoni Gaudí, from Sagrada Família to Park Güell',
    durationMin: 45,
    defaultPoiOrder: [
      'poi-sagrada-familia',
      'poi-casa-batllo',
      'poi-casa-mila',
      'poi-park-guell',
      'poi-casa-vicens',
    ],
    premium: false, // Mixed: some POIs are free, some premium
    coverUrl: 'https://images.unsplash.com/photo-1558642891-54c451256aacd',
    languageCodes: ['en', 'es'],
    rating: 5.0,
    reviewCount: 1234,
  },
  {
    id: 'barcelona-gothic',
    cityId: 'barcelona',
    title: 'Gothic Quarter Secrets',
    summary: 'Wander through medieval streets and discover hidden plazas in the Gothic Quarter',
    durationMin: 35,
    defaultPoiOrder: [
      'poi-cathedral',
      'poi-placa-sant-jaume',
      'poi-placa-reial',
      'poi-jewish-quarter',
    ],
    premium: false,
    coverUrl: 'https://images.unsplash.com/photo-1562883676-8c7feb83f09b',
    languageCodes: ['en', 'es'],
    rating: 4.8,
    reviewCount: 856,
  },
  {
    id: 'barcelona-beach',
    cityId: 'barcelona',
    title: 'Beach & Barceloneta',
    summary: 'From Olympic Port to the seafood taverns of Barceloneta',
    durationMin: 30,
    defaultPoiOrder: [
      'poi-barceloneta-beach',
      'poi-olympic-port',
      'poi-w-hotel',
    ],
    premium: true, // Entire tour is premium
    coverUrl: 'https://images.unsplash.com/photo-1532632643848-85eb18dce0d8',
    languageCodes: ['en', 'es'],
    rating: 4.7,
    reviewCount: 432,
  },

  // Madrid Tours
  {
    id: 'madrid-royal',
    cityId: 'madrid',
    title: 'Royal Madrid',
    summary: 'Discover the grandeur of Madrid\'s Royal Palace and historic center',
    durationMin: 40,
    defaultPoiOrder: [
      'poi-royal-palace',
      'poi-almudena',
      'poi-plaza-mayor',
      'poi-puerta-del-sol',
    ],
    premium: false,
    coverUrl: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325',
    languageCodes: ['en', 'es'],
    rating: 4.9,
    reviewCount: 2103,
  },
  {
    id: 'madrid-art',
    cityId: 'madrid',
    title: 'Art Triangle',
    summary: 'The Prado, Reina Sofía, and Thyssen museums - Madrid\'s golden art mile',
    durationMin: 50,
    defaultPoiOrder: [
      'poi-prado',
      'poi-reina-sofia',
      'poi-thyssen',
      'poi-retiro-park',
    ],
    premium: false,
    coverUrl: 'https://images.unsplash.com/photo-1566041510639-8d95a2490bfb',
    languageCodes: ['en', 'es'],
    rating: 4.6,
    reviewCount: 678,
  },

  // Lisbon Tours
  {
    id: 'lisbon-historic',
    cityId: 'lisbon',
    title: 'Historic Lisbon',
    summary: 'From Belém Tower to the Age of Discoveries',
    durationMin: 45,
    defaultPoiOrder: [
      'poi-belem-tower',
      'poi-jeronimos',
      'poi-discoveries',
      'poi-pasteis-belem',
    ],
    premium: false,
    coverUrl: 'https://images.unsplash.com/photo-1588952854772-8aacfbb3f69c',
    languageCodes: ['en', 'es'],
    rating: 4.8,
    reviewCount: 1456,
  },
  {
    id: 'lisbon-tram',
    cityId: 'lisbon',
    title: 'Tram 28 Journey',
    summary: 'Ride the iconic yellow tram through Lisbon\'s historic neighborhoods',
    durationMin: 35,
    defaultPoiOrder: [
      'poi-graca-viewpoint',
      'poi-alfama',
      'poi-se-cathedral',
      'poi-baixa',
    ],
    premium: true,
    coverUrl: 'https://images.unsplash.com/photo-1565098772267-60af42b5b3d8',
    languageCodes: ['en', 'es'],
    rating: 4.5,
    reviewCount: 289,
  },
];

/**
 * Mock POIs (Points of Interest)
 */
export const MOCK_POIS: POI[] = [
  // Barcelona - Gaudí Tour POIs
  {
    id: 'poi-sagrada-familia',
    tourId: 'barcelona-gaudi',
    title: 'Sagrada Família',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/sagrada-familia.mp3`,
    durationSec: 420, // 7 minutes
    premium: false,
    imageUrl: 'https://images.unsplash.com/photo-1583422409516-2895a77efded',
    transcript: 'Welcome to the Sagrada Família, Antoni Gaudí\'s masterpiece...',
    latitude: 41.4036,
    longitude: 2.1744,
    address: 'Carrer de Mallorca, 401, Barcelona',
  },
  {
    id: 'poi-casa-batllo',
    tourId: 'barcelona-gaudi',
    title: 'Casa Batlló',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/casa-batllo.mp3`,
    durationSec: 300, // 5 minutes
    premium: false,
    imageUrl: 'https://images.unsplash.com/photo-1563820779-3c413a2c6b43',
    latitude: 41.3916,
    longitude: 2.1649,
    address: 'Passeig de Gràcia, 43, Barcelona',
  },
  {
    id: 'poi-casa-mila',
    tourId: 'barcelona-gaudi',
    title: 'Casa Milà (La Pedrera)',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/casa-mila.mp3`,
    durationSec: 360, // 6 minutes
    premium: true, // Premium POI
    imageUrl: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216',
    latitude: 41.3954,
    longitude: 2.1619,
    address: 'Passeig de Gràcia, 92, Barcelona',
  },
  {
    id: 'poi-park-guell',
    tourId: 'barcelona-gaudi',
    title: 'Park Güell',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/park-guell.mp3`,
    durationSec: 480, // 8 minutes
    premium: true, // Premium POI
    imageUrl: 'https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4',
    latitude: 41.4145,
    longitude: 2.1527,
    address: 'Carrer d\'Olot, Barcelona',
  },
  {
    id: 'poi-casa-vicens',
    tourId: 'barcelona-gaudi',
    title: 'Casa Vicens',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/casa-vicens.mp3`,
    durationSec: 240, // 4 minutes
    premium: true, // Premium POI
    imageUrl: 'https://images.unsplash.com/photo-1583422409516-2895a77efded',
    latitude: 41.4034,
    longitude: 2.1504,
    address: 'Carrer de les Carolines, 20-26, Barcelona',
  },

  // Barcelona - Gothic Quarter POIs
  {
    id: 'poi-cathedral',
    tourId: 'barcelona-gothic',
    title: 'Barcelona Cathedral',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/cathedral.mp3`,
    durationSec: 360,
    premium: false,
    imageUrl: 'https://images.unsplash.com/photo-1562883676-8c7feb83f09b',
    latitude: 41.3840,
    longitude: 2.1760,
    address: 'Pla de la Seu, Barcelona',
  },
  {
    id: 'poi-placa-sant-jaume',
    tourId: 'barcelona-gothic',
    title: 'Plaça Sant Jaume',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/placa-sant-jaume.mp3`,
    durationSec: 300,
    premium: false,
    latitude: 41.3828,
    longitude: 2.1767,
    address: 'Plaça Sant Jaume, Barcelona',
  },
  {
    id: 'poi-placa-reial',
    tourId: 'barcelona-gothic',
    title: 'Plaça Reial',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/placa-reial.mp3`,
    durationSec: 280,
    premium: true,
    latitude: 41.3797,
    longitude: 2.1746,
    address: 'Plaça Reial, Barcelona',
  },
  {
    id: 'poi-jewish-quarter',
    tourId: 'barcelona-gothic',
    title: 'Jewish Quarter (El Call)',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/jewish-quarter.mp3`,
    durationSec: 320,
    premium: true,
    latitude: 41.3833,
    longitude: 2.1758,
    address: 'Carrer de Sant Domènec del Call, Barcelona',
  },

  // Barcelona - Beach Tour POIs
  {
    id: 'poi-barceloneta-beach',
    tourId: 'barcelona-beach',
    title: 'Barceloneta Beach',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/barceloneta-beach.mp3`,
    durationSec: 420,
    premium: true,
    latitude: 41.3793,
    longitude: 2.1896,
    address: 'Platja de la Barceloneta, Barcelona',
  },
  {
    id: 'poi-olympic-port',
    tourId: 'barcelona-beach',
    title: 'Olympic Port',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/olympic-port.mp3`,
    durationSec: 360,
    premium: true,
    latitude: 41.3869,
    longitude: 2.1965,
    address: 'Port Olímpic, Barcelona',
  },
  {
    id: 'poi-w-hotel',
    tourId: 'barcelona-beach',
    title: 'W Hotel & Modern Barcelona',
    audioUrl: `${MOCK_AUDIO_BASE}/barcelona/w-hotel.mp3`,
    durationSec: 300,
    premium: true,
    latitude: 41.3687,
    longitude: 2.1906,
    address: 'Plaça de la Rosa dels Vents, 1, Barcelona',
  },

  // Madrid - Royal Tour POIs
  {
    id: 'poi-royal-palace',
    tourId: 'madrid-royal',
    title: 'Royal Palace of Madrid',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/royal-palace.mp3`,
    durationSec: 480,
    premium: false,
    latitude: 40.4179,
    longitude: -3.7142,
    address: 'Calle de Bailén, Madrid',
  },
  {
    id: 'poi-almudena',
    tourId: 'madrid-royal',
    title: 'Almudena Cathedral',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/almudena.mp3`,
    durationSec: 300,
    premium: false,
    latitude: 40.4158,
    longitude: -3.7147,
    address: 'Calle de Bailén, 10, Madrid',
  },
  {
    id: 'poi-plaza-mayor',
    tourId: 'madrid-royal',
    title: 'Plaza Mayor',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/plaza-mayor.mp3`,
    durationSec: 360,
    premium: true,
    latitude: 40.4155,
    longitude: -3.7074,
    address: 'Plaza Mayor, Madrid',
  },
  {
    id: 'poi-puerta-del-sol',
    tourId: 'madrid-royal',
    title: 'Puerta del Sol',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/puerta-del-sol.mp3`,
    durationSec: 300,
    premium: true,
    latitude: 40.4169,
    longitude: -3.7035,
    address: 'Puerta del Sol, Madrid',
  },

  // Madrid - Art Tour POIs
  {
    id: 'poi-prado',
    tourId: 'madrid-art',
    title: 'Museo del Prado',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/prado.mp3`,
    durationSec: 600,
    premium: false,
    latitude: 40.4138,
    longitude: -3.6921,
    address: 'Paseo del Prado, Madrid',
  },
  {
    id: 'poi-reina-sofia',
    tourId: 'madrid-art',
    title: 'Museo Reina Sofía',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/reina-sofia.mp3`,
    durationSec: 540,
    premium: false,
    latitude: 40.4088,
    longitude: -3.6947,
    address: 'Calle de Santa Isabel, 52, Madrid',
  },
  {
    id: 'poi-thyssen',
    tourId: 'madrid-art',
    title: 'Museo Thyssen-Bornemisza',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/thyssen.mp3`,
    durationSec: 480,
    premium: true,
    latitude: 40.4160,
    longitude: -3.6945,
    address: 'Paseo del Prado, 8, Madrid',
  },
  {
    id: 'poi-retiro-park',
    tourId: 'madrid-art',
    title: 'Retiro Park',
    audioUrl: `${MOCK_AUDIO_BASE}/madrid/retiro-park.mp3`,
    durationSec: 420,
    premium: false,
    latitude: 40.4152,
    longitude: -3.6844,
    address: 'Plaza de la Independencia, 7, Madrid',
  },

  // Lisbon - Historic Tour POIs
  {
    id: 'poi-belem-tower',
    tourId: 'lisbon-historic',
    title: 'Belém Tower',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/belem-tower.mp3`,
    durationSec: 420,
    premium: false,
    latitude: 38.6916,
    longitude: -9.2160,
    address: 'Av. Brasília, Lisbon',
  },
  {
    id: 'poi-jeronimos',
    tourId: 'lisbon-historic',
    title: 'Jerónimos Monastery',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/jeronimos.mp3`,
    durationSec: 480,
    premium: false,
    latitude: 38.6979,
    longitude: -9.2061,
    address: 'Praça do Império, Lisbon',
  },
  {
    id: 'poi-discoveries',
    tourId: 'lisbon-historic',
    title: 'Monument to the Discoveries',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/discoveries.mp3`,
    durationSec: 360,
    premium: true,
    latitude: 38.6936,
    longitude: -9.2057,
    address: 'Av. Brasília, Lisbon',
  },
  {
    id: 'poi-pasteis-belem',
    tourId: 'lisbon-historic',
    title: 'Pastéis de Belém',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/pasteis-belem.mp3`,
    durationSec: 240,
    premium: false,
    latitude: 38.6975,
    longitude: -9.2033,
    address: 'Rua de Belém, 84-92, Lisbon',
  },

  // Lisbon - Tram Tour POIs
  {
    id: 'poi-graca-viewpoint',
    tourId: 'lisbon-tram',
    title: 'Graça Viewpoint',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/graca-viewpoint.mp3`,
    durationSec: 360,
    premium: true,
    latitude: 38.7163,
    longitude: -9.1302,
    address: 'Largo da Graça, Lisbon',
  },
  {
    id: 'poi-alfama',
    tourId: 'lisbon-tram',
    title: 'Alfama District',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/alfama.mp3`,
    durationSec: 480,
    premium: true,
    latitude: 38.7131,
    longitude: -9.1293,
    address: 'Alfama, Lisbon',
  },
  {
    id: 'poi-se-cathedral',
    tourId: 'lisbon-tram',
    title: 'Sé Cathedral',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/se-cathedral.mp3`,
    durationSec: 300,
    premium: true,
    latitude: 38.7098,
    longitude: -9.1326,
    address: 'Largo da Sé, Lisbon',
  },
  {
    id: 'poi-baixa',
    tourId: 'lisbon-tram',
    title: 'Baixa District',
    audioUrl: `${MOCK_AUDIO_BASE}/lisbon/baixa.mp3`,
    durationSec: 360,
    premium: true,
    latitude: 38.7115,
    longitude: -9.1391,
    address: 'Baixa, Lisbon',
  },
];

/**
 * Helper functions to get data
 */
export const getCityById = (cityId: string): City | undefined => {
  return MOCK_CITIES.find(city => city.id === cityId);
};

export const getTourById = (tourId: string): Tour | undefined => {
  return MOCK_TOURS.find(tour => tour.id === tourId);
};

export const getPoiById = (poiId: string): POI | undefined => {
  return MOCK_POIS.find(poi => poi.id === poiId);
};

export const getToursByCity = (cityId: string): Tour[] => {
  return MOCK_TOURS.filter(tour => tour.cityId === cityId);
};

export const getPoisByTour = (tourId: string): POI[] => {
  return MOCK_POIS.filter(poi => poi.tourId === tourId);
};

export const getPoisByIds = (poiIds: string[]): POI[] => {
  return poiIds.map(id => getPoiById(id)).filter(Boolean) as POI[];
};
