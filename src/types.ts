export interface Car {
  id: string;
  name: string;
  class: string;
  description: string;
  0: string;
  horsepower: string;
  seats: number;
  pricePerDay: number;
  image: string;
  available: boolean;
  reservedUntil?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: string;
  car: string;
  rating: number;
}
