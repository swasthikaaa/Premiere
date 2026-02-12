import express, { Request, Response } from 'express';
import Booking from '../models/Booking';
import Movie from '../models/Movie';

const router = express.Router();

router.get('/summary', async (req: Request, res: Response) => {
    try {
        const bookings = await Booking.find({ status: 'confirmed' });
        const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
        const totalBookings = bookings.length;
        const pendingApprovals = await Booking.countDocuments({ status: 'pending' });
        const movieCount = await Movie.countDocuments();

        res.json({
            totalRevenue,
            totalBookings,
            pendingApprovals,
            movieCount
        });
    } catch (err: any) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

export default router;
