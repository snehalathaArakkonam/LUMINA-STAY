export interface Room {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  size: string; // e.g. "120 m²"
  bedType: string;
  amenities: string[];
  images: string[];
}

export interface TransitOption {
  type: 'airport' | 'railway' | 'cab' | 'helipad' | 'boat';
  name: string;
  time: string;
  price: string; // e.g., "Complimentary" or "$150"
}

export interface Attraction {
  name: string;
  type: 'temple' | 'park' | 'restaurant' | 'museum' | 'nature' | 'beach';
  distance: string;
  rating: number;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  category: 'luxurious' | 'honest' | 'insightful';
}

export interface PriceComparison {
  site: string;
  price: number;
  isLumina: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  tagline: string;
  description: string;
  type: string; // "Villa", "Private Island", "Palace", "Resort", "Alpine Lodge"
  location: string;
  country: string;
  latitude: number;
  longitude: number;
  images: string[];
  rating: number;
  reviewsCount: number;
  pricePerNight: number;
  amenities: string[];
  moods: string[]; // 'romantic' | 'family' | 'solo' | 'business' | 'wellness'
  safetyScore: number;
  sustainabilityScore: number;
  honestStayScore: number;
  platformPrices: PriceComparison[];
  nearbyAttractions: Attraction[];
  transit: TransitOption[];
  rooms: Room[];
  reviews: Review[];
  aiSummary: string;
  isHiddenGem?: boolean;
  isBestValue?: boolean;
}

export interface UserBooking {
  id: string;
  hotelId: string;
  hotelName: string;
  hotelImage: string;
  location: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  addOns: string[];
  status: 'upcoming' | 'completed' | 'cancelled';
  bookingDate: string;
}

export interface WishlistItem {
  hotelId: string;
  addedAt: string;
}

export interface ItineraryItem {
  time: string;
  activity: string;
  location: string;
  notes?: string;
}

export interface TripPlan {
  id: string;
  hotelId: string;
  hotelName: string;
  location: string;
  durationDays: number;
  startDate: string;
  notes: string;
  itinerary: { [day: number]: ItineraryItem[] };
}
