export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  image: string;
  description: string;
  type: 'Villa' | 'House' | 'Cottage' | 'Apartment';
  city: '123Street' | 'Anytown' | 'New York' | 'Los Angeles';
}

export interface FilterState {
  city: string;
  type: string;
  priceRange: string;
}
