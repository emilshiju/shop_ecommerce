export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  mobile: string;
  pincode: string;
  street: string;
  city: string;
  state: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  items: CartItem[];
  address: Address;
  paymentMethod: string;
}
