# PawFinds - Smart Pet Adoption & Rescue Management System

A comprehensive full-stack web application designed to streamline the pet adoption process, connecting potential adopters with pets in need of loving homes. The system features user authentication, pet management, adoption request handling, payment integration, and an admin dashboard for comprehensive management.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Installation & Setup](#installation--setup)
6. [API Documentation](#api-documentation)
7. [Database Schema](#database-schema)
8. [Frontend Components](#frontend-components)
9. [Authentication & Security](#authentication--security)
10. [Deployment](#deployment)
11. [Future Enhancements](#future-enhancements)

---

## Project Overview

PawFinds is a modern pet adoption platform that bridges the gap between animal shelters/rescue organizations and potential pet adopters. The platform provides an intuitive interface for browsing available pets, submitting adoption applications, and managing the entire adoption workflow.

### Key Objectives

- Simplify the pet adoption process
- Provide a centralized platform for pet listings
- Ensure secure user authentication and data protection
- Enable efficient adoption request management
- Facilitate secure payment processing for adoption fees
- Offer comprehensive admin tools for shelter management

---

## Features

### User Features

| Feature | Description |
|---------|-------------|
| **User Registration/Login** | Secure authentication with JWT tokens and OTP verification |
| **Browse Pets** | View available pets with filtering by species, breed, age, etc. |
| **Pet Details** | Detailed pet profiles with images, descriptions, and adoption status |
| **Adoption Application** | Submit adoption requests with personal information |
| **Profile Management** | View and manage user profile and adoption history |
| **Payment Integration** | Secure payment processing for adoption fees via Stripe |
| **Contact Support** | Reach out to shelter staff for inquiries |

### Admin Features

| Feature | Description |
|---------|-------------|
| **Admin Dashboard** | Comprehensive overview with statistics and charts |
| **Pet Management** | Add, edit, and remove pet listings |
| **Adoption Requests** | Review and process adoption applications |
| **User Management** | Manage registered users and their permissions |
| **Payment Tracking** | Monitor and manage payment transactions |
| **Reports & Analytics** | Visual reports on adoption trends and metrics |

---

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI library for building interactive interfaces |
| React Router DOM | 6.23.1 | Client-side routing |
| Axios | 1.4.0 | HTTP client for API requests |
| Recharts | 2.12.7 | Data visualization and charts |
| Date-fns | 3.6.0 | Date manipulation utilities |
| Moment | 2.29.4 | Date formatting |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | - | JavaScript runtime environment |
| Express | 4.19.2 | Web application framework |
| MongoDB | 6.8.0 | NoSQL database |
| Mongoose | 8.5.3 | MongoDB object modeling |
| JWT | 9.0.2 | JSON Web Token authentication |
| BcryptJS | 3.0.2 | Password hashing |
| Multer | 1.4.5 | File upload handling |
| Nodemailer | 6.9.14 | Email sending service |
| Stripe | 12.13.0 | Payment processing |
| CORS | 2.8.5 | Cross-origin resource sharing |

### Development Tools

| Tool | Purpose |
|------|---------|
| Nodemon | Auto-restart server during development |
| dotenv | Environment variable management |
| Git | Version control |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (React)                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  Home    │ │  Pets    │ │ Profile  │ │  Admin   │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP/REST API
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                      Server (Express)                        │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │    Routes    │ │  Middleware  │ │ Controllers  │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     Database (MongoDB)                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  Users   │ │   Pets   │ │AdoptForm │ │  OTPs    │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└─────────────────────────────────────────────────────────────┘
```

---

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Project
```

### Step 2: Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
mongooseURL=mongodb+srv://<username>:<password>@cluster.mongodb.net/pawfinds
PORT=4000
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
STRIPE_SECRET_KEY=sk_test_your_stripe_key
```

Start the server:

```bash
npm run dev
```

### Step 3: Frontend Setup

```bash
cd Client
npm install
```

Create a `.env` file in the Client directory:

```env
REACT_APP_API_URL=http://localhost:4000
```

Start the React application:

```bash
npm start
```

### Step 4: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

---

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signup` | Register new user |
| POST | `/login` | User login |
| POST | `/logout` | User logout |
| POST | `/api/send-otp` | Send OTP for verification |
| POST | `/api/verify-otp` | Verify OTP code |

### Pet Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/pets` | Get all pets | No |
| GET | `/pets/:id` | Get pet by ID | No |
| POST | `/pets` | Create new pet | Yes |
| PATCH | `/pets/:id` | Update pet | Yes |
| DELETE | `/pets/:id` | Delete pet | Yes |

### Adoption Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/form` | Submit adoption form | Yes |
| GET | `/form` | Get all adoption requests | Yes |
| PATCH | `/form/:id` | Update adoption status | Yes |

### Payment Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/payments/create-payment-intent` | Create payment | Yes |
| POST | `/payments/confirm` | Confirm payment | Yes |

### Dashboard Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/dashboard/stats` | Get dashboard statistics | Yes |
| GET | `/dashboard/adopted` | Get adopted pets history | Yes |

---

## Database Schema

### User Model

```javascript
{
  userName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phoneNumber: String,
  address: String,
  isAdmin: Boolean (default: false),
  createdAt: Date
}
```

### Pet Model

```javascript
{
  name: String (required),
  species: String (required), // dog, cat, etc.
  breed: String,
  age: Number,
  gender: String,
  description: String,
  image: String,
  status: String, // available, pending, adopted
  createdAt: Date
}
```

### Adoption Form Model

```javascript
{
  userId: ObjectId (ref: User),
  petId: ObjectId (ref: Pet),
  fullName: String,
  email: String,
  phone: String,
  address: String,
  hasYard: Boolean,
  hasPets: Boolean,
  status: String, // pending, approved, rejected
  createdAt: Date
}
```

### OTP Model

```javascript
{
  email: String,
  otp: String,
  expiresAt: Date,
  createdAt: Date
}
```

---

## Frontend Components

### Component Structure

```
Client/src/
├── Components/
│   ├── 404/              # Not found page
│   ├── AdminPanel/       # Admin dashboard components
│   ├── AdoptForm/        # Adoption application form
│   ├── Auth/             # Login/Register components
│   ├── Contact/          # Contact page
│   ├── Footer/           # Footer component
│   ├── Home/             # Homepage components
│   ├── NavBar/           # Navigation bar
│   ├── Payments/         # Payment components
│   ├── Pets/             # Pet listing components
│   ├── Profile/          # User profile
│   └── Services/         # Services page
├── Context/
│   └── AuthContext.js    # Authentication context
├── hooks/                # Custom React hooks
└── App.js               # Main application component
```

### Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `Navbar` | `NavBar/Navbar.js` | Main navigation with auth state |
| `Home` | `Home/Home.js` | Landing page with featured pets |
| `PetGallery` | `Home/PetGallery.js` | Display available pets |
| `PetsViewer` | `Pets/PetsViewer.js` | Detailed pet view |
| `AdoptForm` | `AdoptForm/AdoptForm.js` | Adoption application |
| `AdminPanel` | `AdminPanel/AdminPanel.js` | Admin dashboard |
| `Dashboard` | `AdminPanel/Dashboard.js` | Statistics and charts |
| `Payment` | `Payments/Payment.js` | Payment processing |

---

## Authentication & Security

### JWT Authentication Flow

1. User registers/logs in with credentials
2. Server validates credentials and generates JWT token
3. Token is stored in client-side state (AuthContext)
4. Token is sent with each authenticated request via Authorization header
5. Server middleware validates token before processing request

### Security Measures

- **Password Hashing**: BcryptJS with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **OTP Verification**: Email-based two-factor authentication
- **CORS**: Configured for secure cross-origin requests
- **Input Validation**: Server-side validation on all inputs
- **Protected Routes**: Middleware for route protection

### Environment Variables

All sensitive configuration is stored in environment variables:
- Database connection strings
- JWT secret keys
- Email credentials
- Stripe API keys

---

## Deployment

### Backend Deployment (Example: Render/Heroku)

1. Set environment variables in hosting platform
2. Configure MongoDB Atlas IP whitelist
3. Deploy using Git integration
4. Update frontend API URL

### Frontend Deployment (Example: Vercel/Netlify)

1. Build the React application: `npm run build`
2. Deploy the `build` folder
3. Configure environment variables
4. Set up redirects for SPA routing

### Production Checklist

- [ ] Update API URLs to production endpoints
- [ ] Configure CORS for production domain
- [ ] Set up SSL/HTTPS
- [ ] Configure MongoDB Atlas security
- [ ] Set up monitoring and logging
- [ ] Test payment integration in live mode

---

## Future Enhancements

### Planned Features

1. **Real-time Chat**: Live chat between adopters and shelter staff
2. **Pet Matching Algorithm**: AI-based pet recommendations
3. **Mobile Application**: React Native mobile app
4. **Multi-language Support**: Internationalization (i18n)
5. **Advanced Search**: Filter by location, size, temperament
6. **Veterinary Integration**: Connect with vet clinics
7. **Social Sharing**: Share pets on social media
8. **Foster Management**: Track foster placements
9. **Event Calendar**: Adoption events and meetups
10. **Donation System**: One-time and recurring donations

### Technical Improvements

1. **TypeScript Migration**: Add type safety
2. **Testing Suite**: Unit and integration tests
3. **CI/CD Pipeline**: Automated deployment
4. **Docker Containerization**: Consistent environments
5. **Redis Caching**: Improve performance
6. **GraphQL API**: More efficient data fetching
7. **PWA Support**: Offline capabilities

---

## Contributors

- **Soubhagya Mohapatra** - Developer

## License

This project is licensed under the ISC License.

## Contact

For support or inquiries:
- Email: pawfinds.support@gmail.com
- GitHub: https://github.com/Soubhagya2301

---

## Acknowledgments

- MongoDB Atlas for database hosting
- Stripe for payment processing
- All open-source libraries and frameworks used in this project

A comprehensive full-stack web application designed to streamline the pet adoption process, connecting potential adopters with pets in need of loving homes. The system features user authentication, pet management, adoption request handling, payment integration, and an admin dashboard for comprehensive management.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Installation & Setup](#installation--setup)
6. [API Documentation](#api-documentation)
7. [Database Schema](#database-schema)
8. [Frontend Components](#frontend-components)
9. [Authentication & Security](#authentication--security)
10. [Deployment](#deployment)
11. [Future Enhancements](#future-enhancements)

---

## Project Overview

PawFinds is a modern pet adoption platform that bridges the gap between animal shelters/rescue organizations and potential pet adopters. The platform provides an intuitive interface for browsing available pets, submitting adoption applications, and managing the entire adoption workflow.

### Key Objectives

- Simplify the pet adoption process
- Provide a centralized platform for pet listings
- Ensure secure user authentication and data protection
- Enable efficient adoption request management
- Facilitate secure payment processing for adoption fees
- Offer comprehensive admin tools for shelter management

---

## Features

### User Features

| Feature | Description |
|---------|-------------|
| **User Registration/Login** | Secure authentication with JWT tokens and OTP verification |
| **Browse Pets** | View available pets with filtering by species, breed, age, etc. |
| **Pet Details** | Detailed pet profiles with images, descriptions, and adoption status |
| **Adoption Application** | Submit adoption requests with personal information |
| **Profile Management** | View and manage user profile and adoption history |
| **Payment Integration** | Secure payment processing for adoption fees via Stripe |
| **Contact Support** | Reach out to shelter staff for inquiries |

### Admin Features

| Feature | Description |
|---------|-------------|
| **Admin Dashboard** | Comprehensive overview with statistics and charts |
| **Pet Management** | Add, edit, and remove pet listings |
| **Adoption Requests** | Review and process adoption applications |
| **User Management** | Manage registered users and their permissions |
| **Payment Tracking** | Monitor and manage payment transactions |
| **Reports & Analytics** | Visual reports on adoption trends and metrics |

---

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI library for building interactive interfaces |
| React Router DOM | 6.23.1 | Client-side routing |
| Axios | 1.4.0 | HTTP client for API requests |
| Recharts | 2.12.7 | Data visualization and charts |
| Date-fns | 3.6.0 | Date manipulation utilities |
| Moment | 2.29.4 | Date formatting |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | - | JavaScript runtime environment |
| Express | 4.19.2 | Web application framework |
| MongoDB | 6.8.0 | NoSQL database |
| Mongoose | 8.5.3 | MongoDB object modeling |
| JWT | 9.0.2 | JSON Web Token authentication |
| BcryptJS | 3.0.2 | Password hashing |
| Multer | 1.4.5 | File upload handling |
| Nodemailer | 6.9.14 | Email sending service |
| Stripe | 12.13.0 | Payment processing |
| CORS | 2.8.5 | Cross-origin resource sharing |

### Development Tools

| Tool | Purpose |
|------|---------|
| Nodemon | Auto-restart server during development |
| dotenv | Environment variable management |
| Git | Version control |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (React)                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  Home    │ │  Pets    │ │ Profile  │ │  Admin   │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP/REST API
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                      Server (Express)                        │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │    Routes    │ │  Middleware  │ │ Controllers  │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     Database (MongoDB)                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  Users   │ │   Pets   │ │AdoptForm │ │  OTPs    │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└─────────────────────────────────────────────────────────────┘
```

---

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd Project
```

### Step 2: Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
mongooseURL=mongodb+srv://<username>:<password>@cluster.mongodb.net/pawfinds
PORT=4000
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
STRIPE_SECRET_KEY=sk_test_your_stripe_key
```

Start the server:

```bash
npm run dev
```

### Step 3: Frontend Setup

```bash
cd Client
npm install
```

Create a `.env` file in the Client directory:

```env
REACT_APP_API_URL=http://localhost:4000
```

Start the React application:

```bash
npm start
```

### Step 4: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

---

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signup` | Register new user |
| POST | `/login` | User login |
| POST | `/logout` | User logout |
| POST | `/api/send-otp` | Send OTP for verification |
| POST | `/api/verify-otp` | Verify OTP code |

### Pet Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/pets` | Get all pets | No |
| GET | `/pets/:id` | Get pet by ID | No |
| POST | `/pets` | Create new pet | Yes |
| PATCH | `/pets/:id` | Update pet | Yes |
| DELETE | `/pets/:id` | Delete pet | Yes |

### Adoption Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/form` | Submit adoption form | Yes |
| GET | `/form` | Get all adoption requests | Yes |
| PATCH | `/form/:id` | Update adoption status | Yes |

### Payment Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/payments/create-payment-intent` | Create payment | Yes |
| POST | `/payments/confirm` | Confirm payment | Yes |

### Dashboard Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/dashboard/stats` | Get dashboard statistics | Yes |
| GET | `/dashboard/adopted` | Get adopted pets history | Yes |

---

## Database Schema

### User Model

```javascript
{
  userName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phoneNumber: String,
  address: String,
  isAdmin: Boolean (default: false),
  createdAt: Date
}
```

### Pet Model

```javascript
{
  name: String (required),
  species: String (required), // dog, cat, etc.
  breed: String,
  age: Number,
  gender: String,
  description: String,
  image: String,
  status: String, // available, pending, adopted
  createdAt: Date
}
```

### Adoption Form Model

```javascript
{
  userId: ObjectId (ref: User),
  petId: ObjectId (ref: Pet),
  fullName: String,
  email: String,
  phone: String,
  address: String,
  hasYard: Boolean,
  hasPets: Boolean,
  status: String, // pending, approved, rejected
  createdAt: Date
}
```

### OTP Model

```javascript
{
  email: String,
  otp: String,
  expiresAt: Date,
  createdAt: Date
}
```

---

## Frontend Components

### Component Structure

```
Client/src/
├── Components/
│   ├── 404/              # Not found page
│   ├── AdminPanel/       # Admin dashboard components
│   ├── AdoptForm/        # Adoption application form
│   ├── Auth/             # Login/Register components
│   ├── Contact/          # Contact page
│   ├── Footer/           # Footer component
│   ├── Home/             # Homepage components
│   ├── NavBar/           # Navigation bar
│   ├── Payments/         # Payment components
│   ├── Pets/             # Pet listing components
│   ├── Profile/          # User profile
│   └── Services/         # Services page
├── Context/
│   └── AuthContext.js    # Authentication context
├── hooks/                # Custom React hooks
└── App.js               # Main application component
```

### Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `Navbar` | `NavBar/Navbar.js` | Main navigation with auth state |
| `Home` | `Home/Home.js` | Landing page with featured pets |
| `PetGallery` | `Home/PetGallery.js` | Display available pets |
| `PetsViewer` | `Pets/PetsViewer.js` | Detailed pet view |
| `AdoptForm` | `AdoptForm/AdoptForm.js` | Adoption application |
| `AdminPanel` | `AdminPanel/AdminPanel.js` | Admin dashboard |
| `Dashboard` | `AdminPanel/Dashboard.js` | Statistics and charts |
| `Payment` | `Payments/Payment.js` | Payment processing |

---

## Authentication & Security

### JWT Authentication Flow

1. User registers/logs in with credentials
2. Server validates credentials and generates JWT token
3. Token is stored in client-side state (AuthContext)
4. Token is sent with each authenticated request via Authorization header
5. Server middleware validates token before processing request

### Security Measures

- **Password Hashing**: BcryptJS with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **OTP Verification**: Email-based two-factor authentication
- **CORS**: Configured for secure cross-origin requests
- **Input Validation**: Server-side validation on all inputs
- **Protected Routes**: Middleware for route protection

### Environment Variables

All sensitive configuration is stored in environment variables:
- Database connection strings
- JWT secret keys
- Email credentials
- Stripe API keys

---

## Deployment

### Backend Deployment (Example: Render/Heroku)

1. Set environment variables in hosting platform
2. Configure MongoDB Atlas IP whitelist
3. Deploy using Git integration
4. Update frontend API URL

### Frontend Deployment (Example: Vercel/Netlify)

1. Build the React application: `npm run build`
2. Deploy the `build` folder
3. Configure environment variables
4. Set up redirects for SPA routing

### Production Checklist

- [ ] Update API URLs to production endpoints
- [ ] Configure CORS for production domain
- [ ] Set up SSL/HTTPS
- [ ] Configure MongoDB Atlas security
- [ ] Set up monitoring and logging
- [ ] Test payment integration in live mode

---

## Future Enhancements

### Planned Features

1. **Real-time Chat**: Live chat between adopters and shelter staff
2. **Pet Matching Algorithm**: AI-based pet recommendations
3. **Mobile Application**: React Native mobile app
4. **Multi-language Support**: Internationalization (i18n)
5. **Advanced Search**: Filter by location, size, temperament
6. **Veterinary Integration**: Connect with vet clinics
7. **Social Sharing**: Share pets on social media
8. **Foster Management**: Track foster placements
9. **Event Calendar**: Adoption events and meetups
10. **Donation System**: One-time and recurring donations

### Technical Improvements

1. **TypeScript Migration**: Add type safety
2. **Testing Suite**: Unit and integration tests
3. **CI/CD Pipeline**: Automated deployment
4. **Docker Containerization**: Consistent environments
5. **Redis Caching**: Improve performance
6. **GraphQL API**: More efficient data fetching
7. **PWA Support**: Offline capabilities

---

## Contributors

- **Soubhagya Mohapatra** - Developer

## License

This project is licensed under the ISC License.

## Contact

For support or inquiries:
- Email: pawfinds.support@gmail.com
- GitHub: https://github.com/Soubhagya2301

---

## Acknowledgments

- MongoDB Atlas for database hosting
- Stripe for payment processing
- All open-source libraries and frameworks used in this project
