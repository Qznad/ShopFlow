# ShopFlow - E-commerce Platform

## Overview
ShopFlow is a comprehensive e-commerce platform built with Spring Boot 3 backend and Next.js frontend. It supports three user roles: ADMIN, SELLER, and CUSTOMER.

## Features

### Backend (Spring Boot)
- **Authentication & Security**: JWT-based authentication with role-based access control
- **User Management**: Customer, Seller, and Admin roles with profile management
- **Product Management**: CRUD operations with variants, categories, and images
- **Shopping Cart**: Persistent cart with quantity management and totals
- **Order Management**: Complete order lifecycle with status tracking and history
- **Review System**: Product reviews with ratings and admin approval workflow
- **Coupon System**: Discount codes with usage limits, expiration, and validation
- **Category Management**: Hierarchical product categories with parent-child relationships
- **Address Management**: User addresses for shipping
- **Seller Profiles**: Business profiles for sellers

### Frontend (Next.js)
- Modern React-based user interface
- Responsive design with Tailwind CSS
- Authentication integration
- Product browsing, pagination, and search
- Shopping cart functionality
- User dashboard and order history
- Admin dashboard and categories page
- Help and contact pages

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security + JWT**
- **Spring Data JPA + Hibernate**
- **H2 Database** (development)
- **Maven** build tool
- **Lombok** for boilerplate reduction

### Frontend
- **Next.js 16**
- **React 19**
- **TypeScript**
- **Tailwind CSS**

## Backend Setup

### Prerequisites
- Java 17 or 21
- Maven 3.6+

### Running the Application
1. Navigate to the backend directory
2. Run `mvn spring-boot:run`
3. The application will start on port 8080
4. H2 Console: http://localhost:8080/h2-console
5. Swagger UI: http://localhost:8080/swagger-ui.html

### Database
- Development: H2 file database
- Production: PostgreSQL

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update current user profile
- `GET /api/users` - List users (ADMIN)

### Products
- `GET /api/products` - List products (paginated)
- `GET /api/products?q=search` - Search products
- `POST /api/products` - Create product (SELLER/ADMIN)
- `GET /api/products/{id}` - Get product details
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Shopping Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/{itemId}` - Update cart item quantity
- `DELETE /api/cart/items/{itemId}` - Remove item from cart

### Orders
- `POST /api/orders` - Create order from cart
- `POST /api/orders/checkout` - Checkout alias
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get order details
- `PUT /api/orders/{id}/status` - Update order status (ADMIN)
- `PUT /api/orders/{id}/cancel` - Cancel order

### Reviews
- `POST /api/reviews` - Create product review
- `GET /api/reviews/product/{productId}` - Get product reviews
- `GET /api/reviews` - Get all reviews (ADMIN)
- `PUT /api/reviews/{id}/approve` - Approve review (ADMIN)
- `DELETE /api/reviews/{id}` - Delete review

### Coupons (Admin)
- `POST /api/coupons` - Create coupon
- `GET /api/coupons` - List coupons
- `GET /api/coupons/{id}` - Get coupon details
- `PUT /api/coupons/{id}` - Update coupon
- `DELETE /api/coupons/{id}` - Delete coupon
- `GET /api/coupons/validate/{code}` - Validate coupon
- `POST /api/coupons/apply/{code}` - Apply coupon discount

### Categories
- `GET /api/categories` - List categories (paginated)
- `GET /api/categories/root` - Get root categories
- `POST /api/categories` - Create category (ADMIN)
- `GET /api/categories/{id}` - Get category details
- `PUT /api/categories/{id}` - Update category (ADMIN)
- `DELETE /api/categories/{id}` - Delete category (ADMIN)

### Addresses
- `GET /api/addresses` - List current user's addresses
- `POST /api/addresses` - Create address
- `PUT /api/addresses/{id}` - Update address
- `DELETE /api/addresses/{id}` - Delete address

### Seller Profiles
- `GET /api/seller-profiles/me` - Get current seller profile
- `POST /api/seller-profiles/me` - Create or update current seller profile
- `GET /api/seller-profiles/user/{userId}` - Get a seller profile by user id

## Testing

### Backend Tests
```bash
cd backend
mvn test
```

### API Testing
Import the `ShopFlow_Postman_Collection.json` file into Postman to test all endpoints.

## Current Implementation Status

### ✅ Completed
- Complete backend with all features
- JWT authentication and authorization
- All CRUD operations for entities
- Business logic for cart, orders, reviews, coupons
- Input validation and error handling
- Unit tests
- Postman collection for API testing
- Comprehensive documentation
- Next.js frontend with authentication, dashboard, categories, search, cart, and orders

### 📋 Next Steps
- Add more comprehensive testing
- Configure for production deployment
- Add monitoring and logging

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login and get JWT token
- GET /api/users/me - Get current user profile
- PUT /api/users/me - Update current user profile
- GET /api/users - List all users (ADMIN)

### Products
- GET /api/products - List products with pagination
- GET /api/products?q=search - Search products
- GET /api/products/{id} - Get product details
- POST /api/products - Create product (SELLER/ADMIN)
- PUT /api/products/{id} - Update product
- DELETE /api/products/{id} - Deactivate product

### Cart
- GET /api/cart - Get user's cart
- POST /api/cart/items - Add item to cart
- PUT /api/cart/items/{itemId} - Update item quantity
- DELETE /api/cart/items/{itemId} - Remove item from cart

### Orders
- POST /api/orders - Create order from cart
- POST /api/orders/checkout - Checkout alias
- GET /api/orders - Get user's orders
- GET /api/orders/{id} - Get order details
- GET /api/orders/my - Get user's orders
- PUT /api/orders/{id}/status - Update order status (ADMIN/SELLER)
- PUT /api/orders/{id}/cancel - Cancel order (CUSTOMER)

### Addresses
- GET /api/addresses - Get current user's addresses
- POST /api/addresses - Add address
- PUT /api/addresses/{id} - Update address
- DELETE /api/addresses/{id} - Delete address

### Seller Profiles
- GET /api/seller-profiles/me - Get current seller profile
- POST /api/seller-profiles/me - Create or update current seller profile
- GET /api/seller-profiles/user/{userId} - Get public seller profile

## Testing the API
You can use tools like Postman or curl to test the endpoints. Remember to include the JWT token in the Authorization header for protected routes.

Example registration:
```json
POST /api/auth/register
{
  "email": "test@example.com",
  "motDePasse": "password123",
  "prenom": "John",
  "nom": "Doe",
  "role": "CUSTOMER"
}
```
