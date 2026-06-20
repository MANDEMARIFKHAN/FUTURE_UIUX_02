import { Service, ServiceCategory, Stylist, Booking } from './types';

export const CATEGORIES: ServiceCategory[] = [
  { id: 'c1', name: 'Haircut', icon: 'Scissors' },
  { id: 'c2', name: 'Hair Spa', icon: 'Sparkles' },
  { id: 'c3', name: 'Facial', icon: 'FaceSmile' },
  { id: 'c4', name: 'Beard', icon: 'UserCircle' },
  { id: 'c5', name: 'Makeup', icon: 'Sun' },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    categoryId: 'c1',
    name: 'Classic Haircut',
    description: 'A traditional tailored cut, wash and basic styling to keep you looking sharp and fresh.',
    price: 499,
    durationMinutes: 45,
    imageUrl: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's2',
    categoryId: 'c1',
    name: 'Style & Blow Dry',
    description: 'Expert styling and blow dry for a polished, voluminous finish perfectly suited to your hair type.',
    price: 799,
    durationMinutes: 60,
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's3',
    categoryId: 'c4',
    name: 'Beard Trim & Shape',
    description: 'Detailed beard trimming and shaping to maintain your facial hair exactly how you like it.',
    price: 299,
    durationMinutes: 30,
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's4',
    categoryId: 'c3',
    name: 'Deep Cleansing Facial',
    description: 'A revitalizing skin treatment that deeply cleanses, exfoliates, and hydrates.',
    price: 999,
    durationMinutes: 60,
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's5',
    categoryId: 'c1',
    name: 'Hair Color',
    description: 'Transform your look with our premium hair coloring services.',
    price: 1499,
    durationMinutes: 60,
    imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's6',
    categoryId: 'c2',
    name: 'Keratin Treatment',
    description: 'Frizz-free, smooth, and shiny hair that lasts for months.',
    price: 2999,
    durationMinutes: 120,
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's7',
    categoryId: 'c5',
    name: 'Bridal Makeup',
    description: 'Complete bridal makeup package for your special day.',
    price: 5999,
    durationMinutes: 180,
    imageUrl: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    id: 's8',
    categoryId: 'c2',
    name: 'Head Massage',
    description: 'Relaxing head massage with essential oils to relieve stress.',
    price: 399,
    durationMinutes: 30,
    imageUrl: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&q=80&w=400&h=300'
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: 'st1',
    name: 'Sarah Jenkins',
    role: 'Senior Stylist',
    experienceYears: 8,
    rating: 4.9,
    reviewsCount: 124,
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'st2',
    name: 'Michael Chang',
    role: 'Master Barber',
    experienceYears: 12,
    rating: 4.8,
    reviewsCount: 310,
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'st3',
    name: 'Elena Rodriguez',
    role: 'Color Specialist',
    experienceYears: 6,
    rating: 4.7,
    reviewsCount: 89,
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [];
