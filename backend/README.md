# Berry Blush Backend

Express.js + SQLite backend for the Berry Blush accessories store.

## Setup

```bash
cd backend
npm install
node seed.js      # Seed initial product data
npm start         # Start server on port 5000
# or for dev with auto-restart:
npm run dev
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user (auth required) |
| PUT | /api/auth/me | Update profile (auth required) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | List products (optional: ?category=bangles&search=ring) |
| GET | /api/products/:id | Get single product |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Place an order |
| GET | /api/orders | Get user's orders (auth required) |
| GET | /api/orders/:id | Get single order (auth required) |

### Other
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/contact | Submit contact form |
| POST | /api/newsletter | Subscribe to newsletter |
| GET | /api/health | Health check |

## Auth

Protected routes require a Bearer token:
```
Authorization: Bearer <token>
```
Tokens are returned on register/login and expire in 7 days.
