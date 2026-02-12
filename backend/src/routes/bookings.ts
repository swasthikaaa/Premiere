import express, { Request, Response } from 'express';
import Booking from '../models/Booking';
import Show from '../models/Show';
import { pusher } from '../utils/pusher';

const router = express.Router();

// Get bookings for user
router.get('/user/:userId', async (req: Request, res: Response) => {
    try {
        const bookings = await Booking.find({ userId: req.params.userId }).populate('showId');
        res.json(bookings);
    } catch (err: any) {
        res.status(500).json({ error: 'Failed to fetch bookings' });
    }
});

// Create booking
router.post('/', async (req: Request, res: Response) => {
    // Basic transactional logic using session would be ideal for seat booking
    try {
        const { showId, userId, seatIds, totalPrice } = req.body;

        // Check if seats are available
        const show = await Show.findById(showId);
        if (!show) return res.status(404).json({ error: 'Show not found' });

        // Validate seats
        const seatsToBook = (show.seats as any[]).filter((s: any) => seatIds.includes(s.seatId));
        const alreadyBooked = seatsToBook.some((s: any) => s.status === 'booked');

        if (alreadyBooked) {
            return res.status(400).json({ error: 'Some seats already booked' });
        }

        // Update seat status
        show.seats = show.seats.map((s: any) =>
            seatIds.includes(s.seatId) ? { ...s, status: 'booked', lockedBy: userId } : s
        );
        await show.save();

        // Create booking record
        const booking = new Booking({
            showId,
            userId,
            seatIds,
            totalPrice,
            status: 'confirmed',
            bookingRef: `FDFS-${Date.now()}`
        });
        await booking.save();

        // Emitting real-time update
        pusher.trigger(`show-${showId}`, 'booking-confirmed', { seatIds });

        res.status(201).json(booking);
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: 'Booking failed' });
    }
});

export default router;
