# Glamour Glow Backend

Complete backend API for the Glamour Glow e-commerce website.

## Features

- JWT Authentication with bcrypt password hashing
- Product catalog management
- Order processing with wallet integration
- Wallet/funds management system
- Voucher generation, redemption, and sending
- Transaction history tracking
- SQLite database with Prisma ORM

## Quick Start

### Installation

```bash
npm install
```

### Database Setup

```bash
# Run migrations
npx prisma migrate dev

# Seed database with products and vouchers
npm run prisma:seed
```

### Development

```bash
npm run dev
```

Server runs on `http://localhost:3001`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order details (protected)

### Wallet
- `GET /api/wallet` - Get balance (protected)
- `POST /api/wallet/add-funds` - Add funds (protected)
- `GET /api/wallet/transactions` - Get history (protected)

### Vouchers
- `POST /api/vouchers/redeem` - Redeem code (protected)
- `POST /api/vouchers/send` - Send voucher (protected)
- `GET /api/vouchers` - Get available vouchers

## Environment Variables

Create a `.env` file:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
PORT=3001
NODE_ENV=development
```

## Demo Vouchers

- `WELCOME10` - $10
- `BEAUTY20` - $20
- `GLOW50` - $50
- `VIP100` - $100

## Tech Stack

- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite
- JWT + bcrypt
- Express Validator
