import { Property } from '../types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'Villa de luxe avec vue sur la mer',
    description: 'Magnifique villa de luxe située sur les hauteurs de Santa Maria avec une vue panoramique sur l\'océan. Profitez de grands espaces de vie, d\'une piscine privée et d\'un jardin tropical.',
    price: 450000,
    currency: '€',
    type: 'vente',
    location: 'Santa Maria, Île de Sal',
    bedrooms: 4,
    bathrooms: 3,
    area: 250,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Piscine privée', 'Terrasse panoramique', 'Jardin tropical', 'Garage pour 2 voitures', 'Climatisation'],
    isPromoted: true
  },
  {
    id: '2',
    title: 'Appartement moderne en front de mer',
    description: 'Superbe appartement neuf avec accès direct à la plage de Praia. Profitez d\'une vue imprenable sur l\'océan depuis votre balcon privé et des commodités luxueuses.',
    price: 1500,
    currency: '€',
    type: 'location',
    location: 'Praia, Île de Santiago',
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Vue sur l\'océan', 'Accès direct à la plage', 'Piscine commune', 'Sécurité 24/7', 'Climatisation'],
    isPromoted: true
  },
  {
    id: '3',
    title: 'Villa traditionnelle rénovée',
    description: 'Charmante villa traditionnelle entièrement rénovée avec goût, alliant le charme de l\'architecture capverdienne aux commodités modernes.',
    price: 320000,
    currency: '€',
    type: 'vente',
    location: 'Mindelo, Île de São Vicente',
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1591247378418-c77f1532d2f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Architecture traditionnelle', 'Terrasse', 'Jardin exotique', 'Intérieur rénové', 'Proche du centre'],
    isPromoted: false
  },
  {
    id: '4',
    title: 'Penthouse de luxe avec vue panoramique',
    description: 'Penthouse spectaculaire au dernier étage avec terrasses privées offrant une vue à 360° sur l\'océan et les montagnes. Le summum du luxe au Cap Vert.',
    price: 580000,
    currency: '€',
    type: 'vente',
    location: 'Praia, Île de Santiago',
    bedrooms: 3,
    bathrooms: 3,
    area: 220,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Vue panoramique', 'Terrasses privées', 'Piscine à débordement', 'Domotique', 'Ascenseur privé'],
    isPromoted: true
  },
  {
    id: '5',
    title: 'Maison de vacances proche de la plage',
    description: 'Charmante maison de vacances à quelques pas de la plage de Santa Maria. Parfaite pour se détendre et profiter du soleil capverdien.',
    price: 850,
    currency: '€',
    type: 'location',
    location: 'Santa Maria, Île de Sal',
    bedrooms: 2,
    bathrooms: 1,
    area: 95,
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Proche de la plage', 'Terrasse', 'Barbecue', 'Parking', 'Wi-Fi haut débit'],
    isPromoted: false
  },
  {
    id: '6',
    title: 'Terrain constructible avec vue sur mer',
    description: 'Exceptionnel terrain constructible de 1000m² avec vue panoramique sur la mer. Permis de construire déjà accordé pour une villa luxueuse.',
    price: 180000,
    currency: '€',
    type: 'vente',
    location: 'Tarrafal, Île de Santiago',
    bedrooms: 0,
    bathrooms: 0,
    area: 1000,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506863530036-1efeddceb993?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Vue sur mer', 'Terrain plat', 'Permis de construire', 'Accès facile', 'Électricité et eau à proximité'],
    isPromoted: false
  }
];
