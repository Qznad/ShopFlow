// User types
export interface User {
  id: number;
  email: string;
  prenom: string;
  nom: string;
  role: 'ADMIN' | 'SELLER' | 'CUSTOMER';
  actif: boolean;
  dateCreation: string;
}

export interface RegisterRequest {
  email: string;
  motDePasse: string;
  prenom: string;
  nom: string;
  role: 'ADMIN' | 'SELLER' | 'CUSTOMER';
}

export interface LoginRequest {
  email: string;
  motDePasse: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export interface Address {
  id: number;
  rue: string;
  ville: string;
  codePostal: string;
  pays: string;
  principal: boolean;
}

export interface AddressRequest {
  rue: string;
  ville: string;
  codePostal: string;
  pays: string;
  principal?: boolean;
}

export interface SellerProfile {
  id: number;
  userId: number;
  sellerName: string;
  nomBoutique: string;
  description?: string;
  logo?: string;
  note?: number;
}

export interface SellerProfileRequest {
  nomBoutique: string;
  description?: string;
  logo?: string;
}

export interface AdminReview {
  id: number;
  productId: number;
  note: number;
  commentaire: string;
  dateCreation: string;
  approuve: boolean;
  customerId: number;
  customerName: string;
}

// Product types
export interface Product {
  id: number;
  nom: string;
  description: string;
  prix: number;
  prixPromo?: number;
  stock: number;
  actif: boolean;
  dateCreation: string;
  sellerId: number;
  sellerName?: string;
  categoryId?: number;
  category?: Category;
  categories?: Category[];
  images?: string[];
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: number;
  attribut: string;
  valeur: string;
  prixDelta: number;
  stockSupplementaire: number;
}

export interface ProductDTO {
  id: number;
  nom: string;
  description: string;
  prix: number;
  prixPromo?: number;
  stock: number;
  actif: boolean;
  sellerName: string;
  categoryName?: string;
  images: string[];
}

// Cart types
export interface CartItem {
  id: number;
  productId: number;
  product: Product;
  variantId?: number;
  variant?: ProductVariant;
  quantite: number;
  prixUnitaire: number;
}

export interface Cart {
  id: number;
  customerId: number;
  items: CartItem[];
  dateModification: string;
  total: number;
}

export interface CartItemRequest {
  productId: number;
  variantId?: number;
  quantite: number;
}

// Order types
export interface OrderItem {
  id: number;
  productId: number;
  product: Product;
  variantId?: number;
  variant?: ProductVariant;
  quantite: number;
  prix: number;
}

export interface Order {
  id: number;
  numeroCommande?: string;
  customerId: number;
  customerName?: string;
  orderItems: OrderItem[];
  sousTotal?: number;
  fraisLivraison?: number;
  total: number;
  status: string;
  dateCommande: string;
  adresseLivraison?: string;
  couponCode?: string;
  discount?: number;
}

// Review types
export interface Review {
  id: number;
  productId: number;
  userId: number;
  user: User;
  note: number;
  commentaire: string;
  dateReview: string;
  approuve?: boolean;
}

export interface ReviewRequest {
  productId: number;
  note: number;
  commentaire: string;
}

// Coupon types
export interface Coupon {
  id: number;
  code: string;
  type: 'PERCENT' | 'FIXED';
  valeur: number;
  dateExpiration: string;
  usagesMax: number;
  usagesActuels: number;
  actif: boolean;
}

export interface CouponRequest {
  code: string;
  type: 'PERCENT' | 'FIXED';
  valeur: number;
  dateExpiration: string;
  usagesMax: number;
}

// Category types
export interface Category {
  id: number;
  nom: string;
  description: string;
  parentId?: number;
  parentName?: string;
}

export interface CategoryRequest {
  nom: string;
  description: string;
  parentId?: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      sorted: boolean;
      empty: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  sort: {
    sorted: boolean;
    empty: boolean;
    unsorted: boolean;
  };
  empty: boolean;
}
