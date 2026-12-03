# Zerodha Clone

A full-stack clone of the Zerodha stock trading platform, built with the MERN stack. It has a public landing website, user signup and login, and a trading dashboard where users can view holdings, positions and orders, and place buy and sell orders.

## Live Demo

| Part | Link |
|---|---|
| Website (landing page, signup, login) | https://zerodha-clone-project-xpdr.vercel.app |
| Trading dashboard | https://zerodha-clone-project-theta.vercel.app |
| Backend API | https://zerodha-clone-project-trzx.onrender.com |

> **Note:** The backend is hosted on Render's free plan, so it goes to sleep when unused. The first request can take 30 to 60 seconds to respond. After that it works normally.

## Features

- Landing website with pages for products, pricing, about and support
- User signup and login
- Trading dashboard with:
  - Watchlist
  - Holdings
  - Positions
  - Orders
  - Funds
  - Apps
- Buy and sell order window
- Data stored in MongoDB and served through a REST API

## Tech Stack

- **Frontend (website and dashboard):** React, React Router, Axios, Chart.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Deployment:** Vercel (frontend and dashboard), Render (backend), MongoDB Atlas (database)

## Project Structure

```
ZERODHA CLONE
├── backend      # Express server, Mongoose models and schemas, API routes
├── dashboard    # React app for the trading dashboard
└── frontend     # React app for the landing website, signup and login
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/allHoldings` | Get all holdings |
| GET | `/allPositions` | Get all positions |
| GET | `/allOrders` | Get all orders |
| POST | `/newOrder` | Place a new buy or sell order |
| POST | `/signup` | Create a new user |
| POST | `/login` | Log in a user |

## Run Locally

**Prerequisites:** Node.js and a MongoDB Atlas connection string.

1. Clone the repository

   ```bash
   git clone https://github.com/madhurigulbhile/Zerodha-Clone-Project.git
   cd Zerodha-Clone-Project
   ```

2. Set up and start the backend

   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file inside `backend`:

   ```
   MONGO_URL=your_mongodb_connection_string
   PORT=3002
   ```

   Then start it:

   ```bash
   node index.js
   ```

3. Start the website (in a new terminal)

   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Start the dashboard (in another new terminal)

   ```bash
   cd dashboard
   npm install
   npm start
   ```

> The frontend and dashboard currently call the deployed Render backend. To use your own local backend, replace the Render URL in the `axios` and `fetch` calls with `http://localhost:3002`.

## Screenshots

| Landing page | Signup page |
|---|---|
| ![Landing page](img/frontend1.png) | ![Signup](img/Signup.png) |

| Dashboard | Holdings |
|---|---|
| ![Dashboard](img/Dashboard.png) | ![Holdings](img/Holding.png) |

| Buy order window |
|---|
| ![Buy window](img/Order.png) |

## Author

**Madhuri Gulbhile**

- GitHub: [madhurigulbhile](https://github.com/madhurigulbhile)
- LinkedIn: [madhuri-gulbhile](https://linkedin.com/in/madhuri-gulbhile-964436373)