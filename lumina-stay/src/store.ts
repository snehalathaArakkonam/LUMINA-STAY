import { create } from 'zustand';
import { Hotel, UserBooking, WishlistItem, TripPlan, Room } from './types';
import { LUXURY_HOTELS } from './data';

interface SearchParams {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface BookingFlowState {
  hotel: Hotel | null;
  room: Room | null;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  addOns: string[];
  totalPrice: number;
}

interface LuminaStore {
  hotels: Hotel[];
  searchParams: SearchParams;
  selectedMood: string;
  wishlist: WishlistItem[];
  bookings: UserBooking[];
  tripPlans: TripPlan[];
  userLocation: string | null;
  isLocating: boolean;
  filters: {
    priceRange: [number, number];
    minRating: number;
    selectedAmenities: string[];
  };
  bookingFlow: BookingFlowState;
  
  // Auth state
  user: {
    name: string;
    email: string;
    isVIP: boolean;
    tier: string;
    passportAccount: string;
    clubCode: string;
  } | null;
  loginUser: (name: string, email: string) => void;
  logoutUser: () => void;

  // Search actions
  setSearchParams: (params: Partial<SearchParams>) => void;
  setSelectedMood: (mood: string) => void;
  resetSearch: () => void;

  // Filter actions
  setFilterPriceRange: (range: [number, number]) => void;
  setFilterMinRating: (rating: number) => void;
  toggleFilterAmenity: (amenity: string) => void;
  clearFilters: () => void;

  // Wishlist actions
  toggleWishlist: (hotelId: string) => void;
  isInWishlist: (hotelId: string) => boolean;

  // Booking actions
  startBookingFlow: (hotel: Hotel, room: Room, checkIn: string, checkOut: string, guests: number) => void;
  updateBookingFlow: (data: Partial<BookingFlowState>) => void;
  toggleAddOnInFlow: (addOn: string, price: number) => void;
  submitBooking: () => UserBooking;
  cancelBooking: (bookingId: string) => void;

  // Trip planner actions
  addTripPlan: (plan: Omit<TripPlan, 'id'>) => void;
  deleteTripPlan: (planId: string) => void;

  // Geolocation simulation
  autoDetectLocation: () => Promise<string>;
}

const initialSearchParams: SearchParams = {
  location: '',
  checkIn: '',
  checkOut: '',
  guests: 1
};

const initialBookingFlow: BookingFlowState = {
  hotel: null,
  room: null,
  checkIn: '',
  checkOut: '',
  guests: 1,
  guestName: '',
  guestEmail: '',
  guestPhone: '',
  addOns: [],
  totalPrice: 0
};

export const useLuminaStore = create<LuminaStore>((set, get) => ({
  hotels: LUXURY_HOTELS,
  searchParams: initialSearchParams,
  selectedMood: 'all',
  wishlist: [],
  bookings: [
    {
      id: "b-m1",
      hotelId: "h1",
      hotelName: "Aetheria Dome Sanctuary",
      hotelImage: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/1a/8f/0f/aris-caves.jpg?w=900&h=500&s=1",
      location: "Oia, Santorini",
      roomName: "Aetheria Cave Pavilion",
      checkIn: "2026-06-15",
      checkOut: "2026-06-18",
      guests: 2,
      totalPrice: 4350,
      addOns: ["Helicopter Air transfer", "24/7 Butler Support"],
      status: 'upcoming',
      bookingDate: "2026-05-28"
    }
  ],
  tripPlans: [
    {
      id: "tp-m1",
      hotelId: "h1",
      hotelName: "Aetheria Dome Sanctuary",
      location: "Oia, Santorini",
      durationDays: 3,
      startDate: "2026-06-15",
      notes: "Honeymoon wedding anniversary stay. Focus on cliff-edge sunset sights and marine cave explorer spots.",
      itinerary: {
        1: [
          { time: "14:30", activity: "VIP Helipad Landing & Glass check-in", location: "Aetheria Private Pad", notes: "Enjoy complimentary Bollinger champagne" },
          { time: "17:00", activity: "Sunset Caldera Wine Tasting session", location: "Cave Bistro balcony" }
        ],
        2: [
          { time: "09:00", activity: "Morning meditation over cliff terrace", location: "Infinity Spa deck" },
          { time: "13:00", activity: "Sailing Amoudi Bay catamaran yacht lift", location: "Amoudi bay shores", notes: "Arranged with private skipper" }
        ],
        3: [
          { time: "10:00", activity: "Gourmet lobster breakfast service", location: "Pavilion Bedroom" },
          { time: "12:00", activity: "Private luxury Chauffeur drop-off", location: "JFK flight bypass" }
        ]
      }
    }
  ],
  userLocation: null,
  isLocating: false,
  filters: {
    priceRange: [500, 3000],
    minRating: 4.5,
    selectedAmenities: []
  },
  bookingFlow: initialBookingFlow,
  user: {
    name: "Sarah Jenkins",
    email: "sarah.j@lumina.com",
    isVIP: true,
    tier: "Sovereign Elite Tier",
    passportAccount: "ST-9922-CEN",
    clubCode: "ST018-LUM-9922"
  },
  loginUser: (name, email) => set({
    user: {
      name,
      email,
      isVIP: true,
      tier: "Ambassador Club Tier",
      passportAccount: `ST-${Math.floor(1000 + Math.random() * 9000)}-CEN`,
      clubCode: `ST018-LUM-${Math.floor(1000 + Math.random() * 9000)}`
    }
  }),
  logoutUser: () => set({ user: null }),

  setSearchParams: (params) => set((state) => ({
    searchParams: { ...state.searchParams, ...params }
  })),

  setSelectedMood: (mood) => set({ selectedMood: mood }),

  resetSearch: () => set({ searchParams: initialSearchParams, selectedMood: 'all' }),

  setFilterPriceRange: (range) => set((state) => ({
    filters: { ...state.filters, priceRange: range }
  })),

  setFilterMinRating: (rating) => set((state) => ({
    filters: { ...state.filters, minRating: rating }
  })),

  toggleFilterAmenity: (amenity) => set((state) => {
    const amenities = state.filters.selectedAmenities.includes(amenity)
      ? state.filters.selectedAmenities.filter(a => a !== amenity)
      : [...state.filters.selectedAmenities, amenity];
    return {
      filters: { ...state.filters, selectedAmenities: amenities }
    };
  }),

  clearFilters: () => set((state) => ({
    filters: {
      priceRange: [500, 3000],
      minRating: 4.5,
      selectedAmenities: []
    }
  })),

  toggleWishlist: (hotelId) => set((state) => {
    const exists = state.wishlist.some(item => item.hotelId === hotelId);
    if (exists) {
      return { wishlist: state.wishlist.filter(item => item.hotelId !== hotelId) };
    } else {
      return { wishlist: [...state.wishlist, { hotelId, addedAt: new Date().toISOString() }] };
    }
  }),

  isInWishlist: (hotelId) => {
    return get().wishlist.some(item => item.hotelId === hotelId);
  },

  startBookingFlow: (hotel, room, checkIn, checkOut, guests) => {
    const days = Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)));
    const hotelPrice = room.pricePerNight * days;
    set({
      bookingFlow: {
        hotel,
        room,
        checkIn,
        checkOut,
        guests,
        guestName: '',
        guestEmail: '',
        guestPhone: '',
        addOns: [],
        totalPrice: hotelPrice
      }
    });
  },

  updateBookingFlow: (data) => set((state) => ({
    bookingFlow: { ...state.bookingFlow, ...data }
  })),

  toggleAddOnInFlow: (addOn, price) => set((state) => {
    const exists = state.bookingFlow.addOns.includes(addOn);
    const updatedAddOns = exists
      ? state.bookingFlow.addOns.filter(a => a !== addOn)
      : [...state.bookingFlow.addOns, addOn];
    
    // Recalculability
    const checkInDate = new Date(state.bookingFlow.checkIn);
    const checkOutDate = new Date(state.bookingFlow.checkOut);
    const days = Math.max(1, Math.round((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)));
    const roomCost = state.bookingFlow.room ? state.bookingFlow.room.pricePerNight * days : 0;
    
    const addOnCost = exists
      ? -price
      : price;

    return {
      bookingFlow: {
        ...state.bookingFlow,
        addOns: updatedAddOns,
        totalPrice: state.bookingFlow.totalPrice + addOnCost
      }
    };
  }),

  submitBooking: () => {
    const { bookingFlow, bookings } = get();
    if (!bookingFlow.hotel || !bookingFlow.room) {
      throw new Error("Invalid booking details");
    }

    const newBooking: UserBooking = {
      id: `booking-${Math.random().toString(36).substr(2, 9)}`,
      hotelId: bookingFlow.hotel.id,
      hotelName: bookingFlow.hotel.name,
      hotelImage: bookingFlow.hotel.images[0],
      location: bookingFlow.hotel.location,
      roomName: bookingFlow.room.name,
      checkIn: bookingFlow.checkIn,
      checkOut: bookingFlow.checkOut,
      guests: bookingFlow.guests,
      totalPrice: bookingFlow.totalPrice,
      addOns: bookingFlow.addOns,
      status: 'upcoming',
      bookingDate: new Date().toISOString().split('T')[0]
    };

    set({
      bookings: [newBooking, ...bookings],
      bookingFlow: initialBookingFlow // Reset
    });

    return newBooking;
  },

  cancelBooking: (bookingId) => set((state) => ({
    bookings: state.bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' as const } : b)
  })),

  addTripPlan: (plan) => set((state) => {
    const newPlan: TripPlan = {
      ...plan,
      id: `trip-${Math.random().toString(36).substr(2, 9)}`
    };
    return {
      tripPlans: [newPlan, ...state.tripPlans]
    };
  }),

  deleteTripPlan: (planId) => set((state) => ({
    tripPlans: state.tripPlans.filter(p => p.id !== planId)
  })),

  autoDetectLocation: () => {
    set({ isLocating: true });
    return new Promise<string>((resolve) => {
      setTimeout(() => {
        // High luxury match location simulation
        set({
          userLocation: "Santorini, Greece",
          isLocating: false,
          searchParams: {
            ...get().searchParams,
            location: "Santorini, Greece"
          }
        });
        resolve("Santorini, Greece");
      }, 1500);
    });
  }
}));
