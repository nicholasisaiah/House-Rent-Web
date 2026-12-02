# RentEase — House Rent Web Application (MERN Stack)

A full-stack House Rental Management Web Application built with **MongoDB, Express.js, React (Vite + Tailwind CSS), and Node.js**. It connects **Renters**, **Property Owners**, and **Administrators** on a unified digital marketplace.

## Features

- **Role-Based Authentication & Authorization**: JWT stored in `httpOnly` cookies, bcrypt password hashing, and password reset support for **Admin**, **Owner**, and **Renter** accounts.
- **Admin Dashboard**:
  - View all registered users and **Grant / Ungrant** Owner account privileges.
  - Monitor all listed properties and all platform bookings.
- **Owner Dashboard**:
  - Add new property listings with multiple image uploads (Multer).
  - Edit property details, images, and availability status (`Available` / `Unavailable`), or delete listings.
  - Review incoming booking requests and toggle booking status (`pending` ↔ `booked`), automatically updating property availability.
- **Renter Dashboard**:
  - Browse and filter available properties by address, ad type (`Rent` / `Sale`), and property type (`Residential` / `Commercial` / `Land/Plot`).
  - View property & owner details and submit booking requests.
  - Track personal booking history and live booking statuses.

## Project Structure

```text
House Rent Web App/
├── Backend/
│   ├── config/connect.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── ownerController.js
│   │   └── userController.js
│   ├── middlewares/authMiddleware.js
│   ├── models/
│   │   ├── BookingSchema.js
│   │   ├── PropertySchema.js
│   │   └── UserSchema.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── ownerRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/
│   ├── .env.example
│   ├── index.js
│   └── package.json
└── Frontend/
    ├── public/
    ├── src/
    │   ├── images/
    │   ├── modules/
    │   │   ├── admin/
    │   │   ├── common/
    │   │   └── user/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Setup & Execution

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Community Server running locally on port `27017`

### 1. Backend Setup
```bash
cd Backend
npm install
# Create .env from .env.example (or set PORT, MONGO_DB, JWT_KEY)
npm run dev
```
The backend runs on `http://localhost:8001`.

### 2. Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Deploying to Vercel (Full-Stack)

Both `Backend/` and `Frontend/` include ready-to-use `vercel.json` configurations.

### Step 1: Deploy Backend on Vercel
1. Create a free MongoDB cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and copy the connection string (`MONGO_DB`).
2. Import your GitHub repository in Vercel (or run `cd Backend && vercel --prod`).
   - **Root Directory**: `Backend`
   - **Environment Variables**:
     - `MONGO_DB` = `mongodb+srv://<user>:<pass>@cluster.mongodb.net/HouseRent?retryWrites=true&w=majority`
     - `JWT_KEY` = `<your-strong-secret-key>`
     - `CLIENT_URL` = `https://<your-frontend>.vercel.app`
     - `NODE_ENV` = `production`
3. Copy the deployed Backend URL (e.g., `https://rentease-api.vercel.app`).

### Step 2: Deploy Frontend on Vercel
1. Import the same GitHub repository in Vercel as a second project (or run `cd Frontend && vercel --prod`).
   - **Root Directory**: `Frontend`
   - **Framework Preset**: `Vite`
   - **Environment Variable**:
     - `VITE_API_URL` = `https://rentease-api.vercel.app`
2. Update `CLIENT_URL` in your Backend Vercel project if needed and redeploy.

