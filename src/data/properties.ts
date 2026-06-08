import { Property } from '../types';

export const PROPERTIES_DATA: Property[] = [
  {
    id: 'prop-1',
    title: 'Ocean Breeze Villa',
    location: '123 Main Street, Anytown, CA 12345',
    price: 910000,
    beds: 4,
    baths: 2,
    image: '/images/ocean_villa.png',
    description: 'This masterfully designed ocean breeze villa provides an unparalleled coastal living experience. Framed by expansive glass walls, it lets you witness spectacular morning sunrises and enjoy refreshing cool sea breezes throughout the day. Built with premium sustainable materials and featuring a majestic open-plan main salon.',
    type: 'Villa',
    city: 'Anytown'
  },
  {
    id: 'prop-2',
    title: 'Jakson House',
    location: '456 Oak Avenue, New York, NY 10001',
    price: 750000,
    beds: 1,
    baths: 2,
    image: '/images/jakson_house.png',
    description: 'A striking architectural statement in the heart of New York, Jakson House is a warm-toned minimalist sanctuary. This highly functional home is carefully curated with state-of-the-art smart systems, triple-glazed low-emissivity glass windows, custom oak paneling, and an expansive skyline terrace that glows beautifully during twilight hours.',
    type: 'House',
    city: 'New York'
  },
  {
    id: 'prop-3',
    title: 'Lakeside Cottage',
    location: '789 Maple Lane, Los Angeles, 90001',
    price: 540000,
    beds: 3,
    baths: 1,
    image: '/images/lake_cottage.png',
    description: 'Tucked away along the tranquil shoreline of an exclusive freshwater lake, Lakeside Cottage blends classical charm with striking modern detailing. Boasting double-height wood beam ceilings, custom slate fireplaces, dynamic water facing views from every room, and a deep-water dock perfect for quiet evening retreats under the stars.',
    type: 'Cottage',
    city: 'Los Angeles'
  }
];

export const OTHER_PROPERTIES: Property[] = [
  ...PROPERTIES_DATA,
  {
    id: 'prop-4',
    title: 'Skyline Penthouse',
    location: '100 Broadway, New York, NY 10005',
    price: 1250000,
    beds: 3,
    baths: 3,
    image: '/images/villa_dusk.png',
    description: 'A masterpiece of contemporary high-rise luxury, featuring 360-degree panoramic views of East River and downtown Manhattan. Built to exceeding standards of engineering.',
    type: 'Apartment',
    city: 'New York'
  }
];
