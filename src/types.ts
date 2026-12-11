export interface Category {
  id: string;
  name: string;
  hindiName: string;
  icon: string;
  image: string;
  itemCount: number;
}

export interface Product {
  id: string;
  name: string;
  hindiName: string;
  categoryId: string;
  categoryName: string;
  price: number;
  originalPrice: number;
  unit: string;
  image: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  isBestSeller?: boolean;
  isPopular?: boolean;
  isRecommended?: boolean;
  discount?: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  title: string;
  fullName: string;
  phone: string;
  fullAddress: string;
  landmark: string;
  pincode: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  discount: number;
  deliveryFee: number;
  finalAmount: number;
  status: 'Placed' | 'Packed' | 'Out for Delivery' | 'Delivered';
  deliveryAddress: Address;
  paymentMethod: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  isLoggedIn: boolean;
  avatar: string;
}
