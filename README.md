# FDFS Premiere Booking Platform

A full-stack booking platform for Tamil movie premieres, built with the MERN stack and Next.js.

## Technology Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Backend**: Express.js (integrated via Next.js API Routes), MongoDB, Mongoose
- **Real-time**: Pusher
- **Deployment**: Vercel (Serverless Functions)

## Features
- **Role-Based Access**: Admin, Fan Club Leader, Public User.
- **FDFS Booking**: Special early access windows for Fan Clubs.
- **Real-Time Seat Selection**: Optimistic locking with Pusher updates.
- **Celebration Requests**: Banner and decoration slot booking.

## Prerequisites
- Node.js 18+
- MongoDB Atlas Account
- Pusher Account
- Stripe Account

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```
    This will install dependencies for both the root workspace, frontend, and backend packages.

2.  **Environment Variables**
    Create a `.env` file in `frontend` (and `backend` for local dev tools compatibility) with:
    ```env
    MONGO_URI="mongodb+srv://Swasthika23:IaCQgg9HG7ikEF40@purelyhomecluster.qllxyb5.mongodb.net/?appName=PurelyHomeCluster"
    JWT_SECRET="your-secret-key"
    STRIPE_SECRET_KEY="sk_test_..."
    EMAIL_USER="swasthikalingaraj@gmail.com"
    EMAIL_PASS="rmvy hbic pdey tlfy"
    NEXT_PUBLIC_PUSHER_KEY="your-pusher-key"
    NEXT_PUBLIC_PUSHER_CLUSTER="mt1"
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```
    This starts the Next.js development server which serves both the Frontend UI and the Backend API (via `/api/*` routes).
    Access the app at `http://localhost:3000`.

## Deployment to Vercel

1.  Push this repository to GitHub.
2.  Import the project in Vercel.
3.  **Root Directory**: Keep it as the repository root (`./`).
4.  **Framework Preset**: Next.js.
5.  **Build Command**: `npm run build` (This runs the workspace build).
6.  Add Environment Variables in Vercel Settings.

## Project Structure
- `frontend/`: Next.js application (App Router & API Routes).
- `backend/`: Express application logic, Models, and Types (consumed by Frontend).
- `package.json`: Monorepo configuration.

## API Documentation
The API is available at `/api/*`.
- `POST /api/auth/register` - Create new user.
- `POST /api/auth/login` - Authenticate user.
- `GET /api/movies` - List movies. (Mocked in Frontend currently)
- `POST /api/bookings` - Create booking.

## License
MIT
