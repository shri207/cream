export interface MenuItem {
  id: string;
  name: string;
  category: 'stone-ice-cream' | 'rolling-ice-cream' | 'thick-shakes' | 'boba' | 'waffles' | 'pizza' | 'mini-burgers' | 'snacks';
  categoryLabel: string;
  price: number;
  description: string;
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
  isVeg?: boolean;
  calories?: string;
  rating?: number;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  color: string;
  bgGradient: string;
  count: number;
  description: string;
  image: string;
}

export interface SpecialItem extends MenuItem {
  badge: string;
  highlightText: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  accentColor: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
  favoriteItem: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Desserts' | 'Cafe Interior' | 'Milkshakes' | 'Pizza' | 'Ice Cream' | 'Customers';
  image: string;
  likes: number;
  aspect: 'square' | 'tall' | 'wide';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export interface TableReservation {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  occasion?: string;
  message?: string;
}
