# MurphApp - Advanced Fintech Application

## Overview

MurphApp is a comprehensive fintech application built with modern technologies, providing advanced banking, investment, and financial management capabilities. The application follows international standards for security, performance, and user experience.

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **TypeScript** - Type safety
- **Bcrypt** - Password hashing

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Query** - Data fetching
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Features
- **Authentication & Authorization**
  - User registration and login
  - JWT-based authentication
  - Two-factor authentication support
  - Password reset functionality
  - Email verification

- **Account Management**
  - Multiple account types (checking, savings, investment, credit)
  - Real-time balance updates
  - Account transfers
  - Transaction history

- **Transaction Management**
  - Categorized transactions
  - Recurring transactions
  - Transaction search and filtering
  - Receipt attachments

- **Card Management**
  - Virtual and physical cards
  - Card controls (freeze/unfreeze)
  - Spending limits
  - Transaction monitoring

- **Budget Management**
  - Customizable budgets
  - Budget tracking
  - Alerts and notifications
  - Spending analytics

- **Investment Portfolio**
  - Stock, bond, ETF tracking
  - Real-time price updates
  - Portfolio analytics
  - Performance metrics

- **Notifications**
  - Multi-channel notifications (email, SMS, push)
  - Customizable alert preferences
  - Real-time transaction alerts

## Project Structure

```
MurphApp/
|-- backend/
|   |-- config/
|   |   |-- database.js
|   |-- controllers/
|   |   |-- authController.js
|   |   |-- userController.js
|   |   |-- accountController.js
|   |   |-- transactionController.js
|   |-- middleware/
|   |   |-- auth.js
|   |   |-- errorHandler.js
|   |-- models/
|   |   |-- User.js
|   |   |-- Account.js
|   |   |-- Transaction.js
|   |   |-- Card.js
|   |   |-- Budget.js
|   |   |-- Investment.js
|   |   |-- Notification.js
|   |-- routes/
|   |   |-- auth.js
|   |   |-- users.js
|   |   |-- accounts.js
|   |   |-- transactions.js
|   |   |-- cards.js
|   |   |-- investments.js
|   |   |-- budgets.js
|   |   |-- notifications.js
|   |   |-- plaid.js
|   |-- utils/
|   |   |-- AppError.js
|   |   |-- helpers.js
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|
|-- frontend/
|   |-- src/
|   |   |-- app/
|   |   |-- components/
|   |   |   |-- Dashboard.tsx
|   |   |   |-- Login.tsx
|   |   |   |-- Providers.tsx
|   |   |-- hooks/
|   |   |   |-- useAuth.ts
|   |   |-- lib/
|   |   |   |-- api.ts
|   |   |-- store/
|   |   |   |-- authStore.ts
|   |   |-- styles/
|   |   |   |-- globals.css
|   |   |-- types/
|   |   |   |-- index.ts
|   |   |-- utils/
|   |-- public/
|   |-- package.json
|   |-- next.config.js
|   |-- tailwind.config.js
|   |-- tsconfig.json
|
|-- README.md
|-- .gitignore
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/murphapp.git
   cd murphapp
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure your environment variables
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   cp .env.local.example .env.local
   # Configure your environment variables
   npm run dev
   ```

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/murphapp
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PLAID_CLIENT_ID=your_plaid_client_id
PLAID_SECRET=your_plaid_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=MurphApp
```

## API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01"
}
```

#### POST /api/auth/login
User login
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /api/auth/me
Get current user profile (requires authentication)

#### POST /api/auth/logout
Logout user (requires authentication)

### Account Endpoints

#### GET /api/accounts
Get all user accounts (requires authentication)

#### POST /api/accounts
Create new account (requires authentication)

#### GET /api/accounts/:id
Get specific account details (requires authentication)

#### POST /api/accounts/:id/transfer
Transfer funds between accounts (requires authentication)

### Transaction Endpoints

#### GET /api/transactions
Get user transactions with pagination and filtering (requires authentication)

#### POST /api/transactions
Create new transaction (requires authentication)

#### GET /api/transactions/summary
Get transaction summary and analytics (requires authentication)

## Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt for secure password storage
- **Rate Limiting** - Prevent brute force attacks
- **Input Validation** - Comprehensive input sanitization
- **CORS Protection** - Cross-origin resource sharing controls
- **Helmet.js** - Security headers
- **MongoDB Sanitization** - NoSQL injection protection

## Deployment

### Backend Deployment (Heroku)

1. **Create Heroku app**
   ```bash
   heroku create murphapp-backend
   ```

2. **Set environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_jwt_secret
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel --prod
   ```

### Docker Deployment

1. **Build Docker images**
   ```bash
   docker build -t murphapp-backend ./backend
   docker build -t murphapp-frontend ./frontend
   ```

2. **Run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact support@murphapp.com or create an issue on GitHub.

## Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] AI-powered financial insights
- [ ] Cryptocurrency integration
- [ ] International banking features
- [ ] Multi-language support
