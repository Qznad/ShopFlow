import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  Product,
  Cart,
  CartItem,
  CartItemRequest,
  Order,
  Review,
  ReviewRequest,
  Coupon,
  CouponRequest,
  Category,
  CategoryRequest,
  User,
  Address,
  AddressRequest,
  SellerProfile,
  SellerProfileRequest,
  AdminReview,
  PaginatedResponse,
  ApiResponse
} from '@/types';
import { clearTokens, getAccessToken } from '@/lib/auth';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include JWT token
    this.api.interceptors.request.use(
      (config) => {
        const token = getAccessToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Redirect to login when the session is no longer valid.
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          clearTokens();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Authentication
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  // Products
  async getProducts(page = 0, size = 10, query?: string, sellerId?: number): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
    });
    if (query?.trim()) {
      params.set('q', query.trim());
    }
    if (sellerId !== undefined) {
      params.set('sellerId', sellerId.toString());
    }

    const response = await this.api.get<any>(`/products?${params.toString()}`);
    // Handle potential response wrapping
    const data = response.data;
    if (data && typeof data === 'object' && 'content' in data) {
      return data;
    } else if (data && typeof data === 'object' && 'data' in data && data.data.content) {
      return data.data;
    }
    return data || { content: [], totalPages: 0, totalElements: 0, currentPage: 0 };
  }

  async getProductById(id: number): Promise<Product> {
    const response = await this.api.get<Product>(`/products/${id}`);
    return response.data;
  }

  async createProduct(data: Record<string, unknown>): Promise<Product> {
    const response = await this.api.post<Product>('/products', data);
    return response.data;
  }

  async updateProduct(id: number, data: Record<string, unknown>): Promise<Product> {
    const response = await this.api.put<Product>(`/products/${id}`, data);
    return response.data;
  }

  async deleteProduct(id: number): Promise<void> {
    await this.api.delete(`/products/${id}`);
  }

  // Cart
  async getCart(): Promise<Cart> {
    const response = await this.api.get<Cart>('/cart');
    return response.data;
  }

  async getCartItems(): Promise<CartItem[]> {
    const response = await this.api.get<any>('/cart/items');
    // Handle both wrapped and unwrapped responses
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    } else if (data && typeof data === 'object' && Array.isArray(data.data)) {
      return data.data;
    } else if (data && typeof data === 'object' && Array.isArray(data.content)) {
      return data.content;
    }
    return [];
  }

  async addToCart(data: CartItemRequest): Promise<Cart> {
    const response = await this.api.post<Cart>('/cart/items', data);
    return response.data;
  }

  async updateCartItemQuantity(itemId: number, quantity: number): Promise<void> {
    await this.api.put(`/cart/items/${itemId}/quantity`, { quantite: quantity });
  }

  async updateCartItem(itemId: number, quantity: number): Promise<Cart> {
    const response = await this.api.put<Cart>(`/cart/items/${itemId}`, { quantite: quantity });
    return response.data;
  }

  async removeCartItem(itemId: number): Promise<void> {
    await this.api.delete(`/cart/items/${itemId}`);
  }

  async removeFromCart(itemId: number): Promise<void> {
    await this.api.delete(`/cart/items/${itemId}`);
  }

  // Orders
  async createOrder(couponCode?: string): Promise<Order> {
    const data = { adresseLivraison: 'Default shipping address', ...(couponCode ? { couponCode } : {}) };
    const response = await this.api.post<Order>('/orders', data);
    return response.data;
  }

  async checkout(): Promise<Order> {
    const response = await this.api.post<Order>('/orders/checkout', {
      adresseLivraison: 'Default shipping address'
    });
    return response.data;
  }

  async getOrders(): Promise<Order[]> {
    const response = await this.api.get<any>('/orders');
    // Handle both wrapped and unwrapped responses
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    } else if (data && typeof data === 'object' && Array.isArray(data.data)) {
      return data.data;
    } else if (data && typeof data === 'object' && Array.isArray(data.content)) {
      return data.content;
    }
    return [];
  }

  async getUserOrders(): Promise<Order[]> {
    const response = await this.api.get<any>('/orders/user');
    // Handle both wrapped and unwrapped responses
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    } else if (data && typeof data === 'object' && Array.isArray(data.data)) {
      return data.data;
    } else if (data && typeof data === 'object' && Array.isArray(data.content)) {
      return data.content;
    }
    return [];
  }

  async getOrder(id: number): Promise<Order> {
    const response = await this.api.get<Order>(`/orders/${id}`);
    return response.data;
  }

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const response = await this.api.put<Order>(`/orders/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
    return response.data;
  }

  // Reviews
  async createReview(data: ReviewRequest): Promise<Review> {
    const response = await this.api.post<Review>('/reviews', data);
    return response.data;
  }

  async getProductReviews(productId: number, page = 0, size = 10): Promise<PaginatedResponse<Review>> {
    const response = await this.api.get<PaginatedResponse<Review>>(`/reviews/product/${productId}?page=${page}&size=${size}`);
    return response.data;
  }

  async getAllReviews(page = 0, size = 10): Promise<PaginatedResponse<AdminReview>> {
    const response = await this.api.get<PaginatedResponse<AdminReview>>(`/reviews?page=${page}&size=${size}`);
    return response.data;
  }

  async approveReview(reviewId: number): Promise<Review> {
    const response = await this.api.put<Review>(`/reviews/${reviewId}/approve`);
    return response.data;
  }

  async deleteReview(reviewId: number): Promise<void> {
    await this.api.delete(`/reviews/${reviewId}`);
  }

  // Coupons
  async createCoupon(data: CouponRequest): Promise<Coupon> {
    const response = await this.api.post<Coupon>('/coupons', data);
    return response.data;
  }

  async getCoupons(page = 0, size = 10): Promise<PaginatedResponse<Coupon>> {
    const response = await this.api.get<PaginatedResponse<Coupon>>(`/coupons?page=${page}&size=${size}`);
    return response.data;
  }

  async getCoupon(id: number): Promise<Coupon> {
    const response = await this.api.get<Coupon>(`/coupons/${id}`);
    return response.data;
  }

  async getCouponByCode(code: string): Promise<Coupon> {
    const response = await this.api.get<Coupon>(`/coupons/code/${code}`);
    return response.data;
  }

  async updateCoupon(id: number, data: CouponRequest): Promise<Coupon> {
    const response = await this.api.put<Coupon>(`/coupons/${id}`, data);
    return response.data;
  }

  async deleteCoupon(id: number): Promise<void> {
    await this.api.delete(`/coupons/${id}`);
  }

  async validateCoupon(code: string): Promise<boolean> {
    const response = await this.api.get<boolean>(`/coupons/validate/${code}`);
    return response.data;
  }

  async applyCoupon(code: string, totalAmount: number): Promise<number> {
    const response = await this.api.post<number>(`/coupons/apply/${code}`, null, {
      params: { totalAmount }
    });
    return response.data;
  }

  // Categories
  async getCategories(page = 0, size = 10): Promise<PaginatedResponse<Category>> {
    const response = await this.api.get<PaginatedResponse<Category>>(`/categories?page=${page}&size=${size}`);
    return response.data;
  }

  async getRootCategories(): Promise<Category[]> {
    const response = await this.api.get<any>('/categories/root');
    // Handle both wrapped and unwrapped responses
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    } else if (data && typeof data === 'object' && Array.isArray(data.data)) {
      return data.data;
    } else if (data && typeof data === 'object' && Array.isArray(data.content)) {
      return data.content;
    }
    return [];
  }

  async getCategory(id: number): Promise<Category> {
    const response = await this.api.get<Category>(`/categories/${id}`);
    return response.data;
  }

  async createCategory(data: CategoryRequest): Promise<Category> {
    const response = await this.api.post<Category>('/categories', data);
    return response.data;
  }

  async updateCategory(id: number, data: CategoryRequest): Promise<Category> {
    const response = await this.api.put<Category>(`/categories/${id}`, data);
    return response.data;
  }

  async deleteCategory(id: number): Promise<void> {
    await this.api.delete(`/categories/${id}`);
  }

  // Users / profile
  async getCurrentUser(): Promise<User> {
    const response = await this.api.get<User>('/users/me');
    return response.data;
  }

  async getUsers(): Promise<User[]> {
    const response = await this.api.get<User[]>('/users');
    return response.data;
  }

  async updateProfile(data: Pick<User, 'prenom' | 'nom'>): Promise<User> {
    const response = await this.api.put<User>('/users/me', data);
    return response.data;
  }

  // Addresses
  async getAddresses(): Promise<Address[]> {
    const response = await this.api.get<Address[]>('/addresses');
    return response.data;
  }

  async createAddress(data: AddressRequest): Promise<Address> {
    const response = await this.api.post<Address>('/addresses', data);
    return response.data;
  }

  async updateAddress(id: number, data: AddressRequest): Promise<Address> {
    const response = await this.api.put<Address>(`/addresses/${id}`, data);
    return response.data;
  }

  async deleteAddress(id: number): Promise<void> {
    await this.api.delete(`/addresses/${id}`);
  }

  // Seller profiles
  async getMySellerProfile(): Promise<SellerProfile> {
    const response = await this.api.get<SellerProfile>('/seller-profiles/me');
    return response.data;
  }

  async saveMySellerProfile(data: SellerProfileRequest): Promise<SellerProfile> {
    const response = await this.api.post<SellerProfile>('/seller-profiles/me', data);
    return response.data;
  }

  async getSellerProfile(userId: number): Promise<SellerProfile> {
    const response = await this.api.get<SellerProfile>(`/seller-profiles/user/${userId}`);
    return response.data;
  }
}

export const apiService = new ApiService();
