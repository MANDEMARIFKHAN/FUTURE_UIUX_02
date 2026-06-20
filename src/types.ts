export type Tab = 'home' | 'bookings' | 'notifications' | 'profile';

export type FlowState =
  | 'splash'
  | 'login'
  | 'main'
  | 'service_details'
  | 'stylist_selection'
  | 'datetime_selection'
  | 'booking_summary'
  | 'confirmation';

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  imageUrl: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

export interface Booking {
  id: string;
  service: Service;
  stylist: Stylist;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}
