import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import moviesRoutes from './routes/movies';
import bookingsRoutes from './routes/bookings';
import theatresRoutes from './routes/theatres';
import fanClubsRoutes from './routes/fanClubs';
import statsRoutes from './routes/stats';
import assetsRoutes from './routes/assets';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Pusher configuration moved to utils/pusher.ts

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', moviesRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/theatres', theatresRoutes);
app.use('/api/fan-clubs', fanClubsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/assets', assetsRoutes);

// Health Check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fdfs-premiere';

export const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) return;
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('MongoDB connection error:', err);
    }
};

connectDB();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});

export { app };
export default app;
