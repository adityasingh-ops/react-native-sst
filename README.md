# 🛒 E-Commerce Grocery Delivery Platform

A full-stack React Native mobile application for grocery delivery with authentication, real-time location tracking, and a complete e-commerce experience.

![React Native](https://img.shields.io/badge/React_Native-0.81.5-61DAFB?style=flat&logo=react)
![Expo](https://img.shields.io/badge/Expo-SDK_54-000020?style=flat&logo=expo)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb)

## ✨ Features

### 🔐 Authentication System
- Email & password authentication
- Google Login integration
- JWT token-based security
- User session persistence

### 📱 User Features
- **Onboarding Screens**: Smooth login and signup flow
- **Forgot Password**: OTP verification system
- **Home Page**: Browse and search products by category
- **Shopping Cart**: Add, remove, and manage cart items
- **Location Picker**: Interactive map with Leaflet for delivery address
- **Auto-suggest Search**: Real-time location search with debouncing
- **User Persistence**: State management with AsyncStorage

### 🗺️ Location Features
- Current location detection with GPS
- Interactive map interface using Leaflet
- Address search with auto-suggestions
- Reverse geocoding for address display

### 🛠️ Technical Features
- Server-side product and category management
- RESTful API with Express.js
- MongoDB database with Mongoose ORM
- Protected routes with authentication middleware
- File-based routing with Expo Router
- NativeWind for Tailwind CSS styling

## 📦 Tech Stack

### Frontend
- **React Native** 0.81.5
- **Expo** SDK 54
- **Expo Router** 6.0 (File-based routing)
- **NativeWind** 4.2.1 (Tailwind CSS)
- **React Navigation** 7.1
- **Expo Location** for GPS services
- **React Native WebView** for map integration

### Backend
- **Node.js** with Express 5.1.0
- **MongoDB** with Mongoose 8.19.3
- **JWT** for authentication
- **bcryptjs** for password hashing

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB installed and running
- Expo CLI
- iOS Simulator / Android Emulator / Expo Go app

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd React-Native-2027
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the backend:
   ```bash
   cd server
   npm install
   ```

4. Configure MongoDB:
   - Update `server/config/dbConfig.js` with your MongoDB connection string
   - Default: `mongodb://localhost:27017/grocery-app`

5. Seed the database:
   ```bash
   cd server
   npm run seed
   ```

6. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

7. Start the Expo app:
   ```bash
   npx expo start
   ```

8. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app

## 📁 Project Structure

```
React-Native-2027/
├── app/                          # Expo Router screens
│   ├── (auth)/                   # Authentication flow
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── (main)/                   # Main app screens
│   │   └── home.tsx              # Product browsing
│   ├── _layout.tsx               # Root layout
│   └── index.tsx                 # Entry screen
├── components/
│   └── LocationPicker.tsx        # Interactive map component
├── server/                       # Backend API
│   ├── models/                   # Mongoose schemas
│   │   ├── user.model.js
│   │   ├── product.model.js
│   │   └── category.model.js
│   ├── routes/                   # API endpoints
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   └── category.routes.js
│   ├── middleware/
│   │   └── auth.middleware.js    # JWT verification
│   ├── config/
│   │   └── dbConfig.js           # MongoDB connection
│   └── index.js                  # Express server
├── utils/
│   └── api.js                    # API client utilities
└── assets/                       # Images and resources
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (supports ?category, ?q, ?limit, ?inStock)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (protected)

## 🎯 Roadmap

### Planned Features
- [ ] Admin dashboard
- [ ] Payment gateway integration
- [ ] Order management system
- [ ] Redux/Zustand for global state
- [ ] Rate limiting and API optimizations
- [ ] React Query for data fetching
- [ ] Push notifications
- [ ] App Store / Play Store deployment

## 🧪 Current Status

### ✅ Completed
- Authentication system with JWT
- Product and category models
- RESTful API endpoints
- Frontend-backend integration
- Location picker with Leaflet maps
- Search functionality
- Database seeding

### 🚧 In Progress
- Shopping cart functionality
- Order management
- Payment integration

## 👨‍💻 Author

**Aditya Singh**
- GitHub: [@adityasingh-ops](https://github.com/adityasingh-ops)

## 📄 License

This project is created for educational purposes.

---

**Note**: This is an active development project. Features are being added continuously! 🚀
