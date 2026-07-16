# Berry Blush 🍓

A full-stack accessories e-commerce store built with React + Vite (frontend) and Express + SQLite (backend).

## Project Structure

```
berryblush/
├── src/                    # React frontend (Vite)
│   ├── assets/
│   │   ├── components/     # Reusable components
│   │   └── pages/          # Page components
│   ├── context/
│   │   └── CartContext.jsx # Cart & Wishlist state
│   └── data/               # Static product/category data
├── backend/                # Express.js backend
│   ├── server.js
│   ├── db.js
│   └── seed.js
└── public/                 # Static assets
```

## Pages

| Route | Page |
|-------|------|
| / | Home |
| /shop | Shop (all products) |
| /category/:category | Category Products |
| /gifts | Gift & Combos |
| /product/:id | Product Detail |
| /cart | Shopping Cart |
| /wishlist | Wishlist |
| /profile | User Profile |
| /checkout | Checkout |
| /about | About Us |

## Running the Project

### Frontend
```bash
npm install
npm run dev
# Opens at http://localhost:5173
```

### Backend
```bash
cd backend
npm install
node seed.js   # populate DB
npm start
# Runs at http://localhost:5000
```

The frontend works fully without the backend (uses localStorage for cart/wishlist). The backend adds order persistence and user authentication.
