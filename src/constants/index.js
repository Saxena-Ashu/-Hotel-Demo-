export const NAV_LINKS = [
  'Home', 
  'Accommodations', 
  'Dining', 
  'Experiences', 
  'Gallery', 
  'Location'
];

export const ROOMS = [
  {
    id: 1,
    title: 'Ocean Suite',
    desc: 'Panoramic sea views, private terrace',
    capacity: '2 Adults',
    area: '65 m²',
    features: 'King bed, ocean tub',
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop'
  },
  {
    id: 2,
    title: 'Garden Villa',
    desc: 'Tropical garden escape with plunge pool',
    capacity: '4 Adults',
    area: '110 m²',
    features: '2 bedrooms, pool',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop'
  },
  {
    id: 3,
    title: 'Heritage Room',
    desc: 'Colonial elegance with modern comfort',
    capacity: '2 Adults',
    area: '45 m²',
    features: 'Four-poster bed, antique decor',
    img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop'
  }
];

export const HIGHLIGHTS = [
  { id: 1, icon: '🛏️', label: 'Luxury Rooms' },
  { id: 2, icon: '🍽️', label: 'Fine Dining' },
  { id: 3, icon: '🏔️', label: 'Scenic Views' },
  { id: 4, icon: '❤️', label: 'Premium Hospitality' }
];

export const EXPERIENCES = [
  { 
    id: 1,
    title: 'Spa & Wellness', 
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop' 
  },
  { 
    id: 2,
    title: 'State-of-the-art Gym', 
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop' 
  },
  {
    id: 3,
    title: 'Conference & Events', 
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop' 
  },
  {
    id: 4,
    title: 'Curated Activities', 
    img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=300&fit=crop' 
  },
  {
    id: 5,
    title: 'Local Attractions', 
    img: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&h=300&fit=crop' 
  }
];

export const GALLERY_ITEMS = [
  { id: 1, cat: 'rooms', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=300&fit=crop' },
  { id: 2, cat: 'dining', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=400&fit=crop' },
  { id: 3, cat: 'exterior', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=300&fit=crop' },
  { id: 4, cat: 'events', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=300&h=400&fit=crop' },
  { id: 5, cat: 'rooms', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=300&fit=crop' },
  { id: 6, cat: 'dining', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=400&fit=crop' },
  { id: 7, cat: 'exterior', img: 'https://images.unsplash.com/photo-1584132967338-7eeb4f5d6e2e?w=300&h=300&fit=crop' },
  { id: 8, cat: 'events', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=300&h=300&fit=crop' }
];

export const FACILITIES = [
  'Wifi', 'Parking', 'Power Backup', 'Restaurant', 
  'Laundry', 'Meeting Hall', 'Room Service', '24x7 Reception', 
  'Doctor on Call', 'Air Conditioning', 'Gym', 'Security'
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'A. Kapoor',
    rating: 5,
    review: 'An oasis of calm. The service, the setting, the attention to detail – absolutely flawless.'
  },
  {
    id: 2,
    name: 'S. Williams',
    rating: 5,
    review: 'Every moment felt curated. The staff anticipated our every need. Truly a 5-star experience.'
  },
  {
    id: 3,
    name: 'M. Chen',
    rating: 5,
    review: 'The architecture, the food, the hospitality - everything exceeded our expectations. We will return.'
  }
];


// src/constants/index.js
export const ROOMS_DATA = {
  title: 'Best Rooms & Suites in Bareilly',
  rooms: [
    { name: 'Executive Room', desc: 'Superior comfort for business travelers', img: '/images/executive-room.jpg' },
    { name: 'Superior Room', desc: 'Spacious and elegantly designed', img: '/images/superior-room.jpg' },
    { name: 'Suite', desc: 'Luxurious suites with premium amenities', img: '/images/suite-room.jpg' },
  ]
};

export const THINGS_TO_DO = {
  spiritual: ['Alakhnath Temple', 'Trivati Nath Temple', 'Fun City Temple Complex', 'Dhopeshwar Nath Temple'],
  nature: ['Fun City Water Park', "Children's Park", 'Company Garden'],
  shopping: ['Phoenix United Mall', 'Bareilly City Market', 'Civil Lines Market'],
  culture: ['Bareilly Club', 'Traditional Zari & Surma Markets']
};

// ... add FAQ data, dining data, etc.