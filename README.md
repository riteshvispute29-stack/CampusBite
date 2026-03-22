# Campus Life Canteen Management System

A production-ready full-stack web application for managing campus canteen orders.

## Features
- **OTP Authentication**: Secure Email OTP login using Nodemailer (for Hosts and Guests).
- **Academic Login**: Fast Moodle ID-based login for Students and Faculty.
- **Dynamic Menu**: Time-based menu rendering (Breakfast 8AM-12PM vs Lunch 12PM-4PM).
- **Real-time Order Tracking**: Auto-refreshing status tracking for users.
- **Host Dashboard**: Management panel for canteen staff to update order statuses and track daily revenue.
- **Premium UI**: Glassmorphic elements, modern typography, and fully responsive layout built with Tailwind CSS.

---

## Local Setup Instructions

### 1. Prerequisites
- Node.js installed (v16+)
- MongoDB installed locally OR a MongoDB Atlas connection string.
- A Gmail account with an "App Password" enabled (for sending OTPs).

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Copy `.env.example` to `.env` (or edit `.env` directly)
   - Ensure the following variables are filled:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://127.0.0.1:27017/campusbite
     JWT_SECRET=your_jwt_secret
     EMAIL_USER=your_email@gmail.com
     EMAIL_PASS=your_gmail_app_password
     ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`.

---

## Deployment Instructions

### Backend (Render / Railway)
1. Push your code to a GitHub repository.
2. Sign in to [Render](https://render.com/) or [Railway](https://railway.app/).
3. Create a **New Web Service**.
4. Connect your GitHub repository and select the `backend` folder as the Root Directory.
5. Set the necessary Environment Variables (from your local `.env`). Do **NOT** use `localhost` for `MONGODB_URI`; use a MongoDB Atlas URI.
6. Build Command: `npm install`
7. Start Command: `npm start` (or `node server.js`)
8. Deploy and copy the provided API URL (e.g., `https://campusbite-api.onrender.com`).

### Frontend (Vercel)
1. Sign in to [Vercel](https://vercel.com/) and create a **New Project**.
2. Import your GitHub repository.
3. Edit the project settings:
   - Framework Preset: **Vite**
   - Root Directory: `frontend`
4. In Environment Variables, add your backend API URL:
   ```env
   VITE_API_URL=https://campusbite-api.onrender.com/api
   ```
5. Click **Deploy**. Vercel will build and serve your React application securely.

---

## Default Roles
- **Host**: Enter your email and verify OTP to access the Dashboard.
- **Student**: `MoodleId` (e.g., 201103) & Password `201103@apsit`.
- **Faculty**: `ID` (e.g., FL101) & Password `FL101@apsit`.
- **Guest**: Enter email and verify OTP to place orders.
