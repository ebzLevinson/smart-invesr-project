# Smart Investments (MVP)

A Full Stack project for managing personal investments.  
The system allows users to register, log in, add investments, set goals, and track their progress toward those goals.  
It includes an integration with the **Yahoo Finance API** to fetch real-time stock market data.

---

## Project Goals
- Provide user accounts (Sign Up / Login).
- Manage a personal list of investments (stock symbol, amount, target value).
- Display:
  - Current stock price (from Yahoo Finance).
  - User’s current investment value.
  - Progress toward the target goal.
- Interactive Dashboard:
  - List of investments.
  - Graphs of historical prices.
  - Progress percentage toward the goal.
- Modular architecture to allow swapping the market data provider in the future.

---

## Technologies
### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT (Authentication & Authorization)
- Services Layer (modular providers for external APIs)

### Frontend
- React
- React Router (navigation)
- Fetch / Axios (API calls)
- (Planned) UI Library: Material UI / TailwindCSS

### External API
- [Yahoo Finance 2](https://github.com/gadicc/node-yahoo-finance2) — used to fetch:
  - `search(query)` → search for stocks by text.
  - `getPrice(symbol)` → get current market price of a stock.
  - `getHistory(symbol, period1, period2, interval)` → historical prices.

---

## Project Structure
project/
│
├── backend/
│ ├── controllers/ # Request handling logic
│ ├── middlewares/ # Auth, validation, error handling
│ ├── models/ # Mongoose schemas (User, Investment)
│ ├── routes/ # API routes
│ ├── services/
│ │ └── marketData/ # Market data provider layer
│ │ ├── MarketDataService.js
│ │ ├── YahooFinanceProvider.js
│ │ └── index.js
│ ├── app.js # Express server entry
│ ├── .env # Environment variables
│ └── package.json
│
└── frontend/
├── src/
│ ├── components/ # React components (forms, tables, charts)
│ ├── pages/ # Pages (Login, Signup, Dashboard)
│ ├── App.js # Routing configuration
│ └── index.js
├── public/
└── package.json

---

## Current Features
- Authentication:
  - Sign Up → create new user in DB.
  - Login → returns JWT token, saved in localStorage.
  - Protected Routes → only logged-in users can access the Dashboard.
- Basic Dashboard:
  - Display user’s investments (title, amount, date).
  - Logout functionality.
- Market Data Integration:
  - `search(query)` → search for stocks by name.
  - `getPrice(symbol)` → get real-time stock price.
  - `getHistory(symbol, period1, period2, interval)` → get historical price data.

---

## Planned Features (Extended MVP)
- Add Investment:
  - Form in Dashboard (symbol + amount + target).
  - POST request to backend → save in DB.
- Delete Investment:
  - Button next to each investment in Dashboard.
- Edit Investment (optional):
  - Update amount / target.
- Investment Value Calculation:
  - `amount × current price`.
- Goal Progress Tracking:
  - Show percentage progress toward goal.
- Graphs:
  - Historical charts for each stock.
  - Highlight gains/losses visually.
- Improved UI:
  - Styled with Material UI / TailwindCSS.

---

## Setup & Run

### Backend
```bash
cd backend
npm install
npm start

cd frontend
npm install
npm start

### env
 MONGO_URI=your_mongo_atlas_connection_string
JWT_SECRET=your_secret_key
